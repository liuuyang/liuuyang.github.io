---
title: 让 WebView2 闭嘴：Tauri 里那些「浏览器行为」
description: 用 Tauri 2 做桌面工具时，WebView2 会自带右键菜单、F5、Ctrl+R、DevTools。更要命的是 F5 之后它还会把上次的表单状态和点击一起送回来。
pubDate: 2026-12-16
tags: [Tauri, Rust, WebView2]
---

Tauri 的界面本质是个浏览器。这带来一个直接后果：用户在这个「桌面应用」里能按 F5 刷新、右键「另存为」把界面存成 html、按 Ctrl+R 重载。

我的下载器最先暴露的问题不是这些，而是一个更诡异的：

> 用户说：我右键另存为，存下来一个 html；我按刷新，结果刚删掉的那个假种子任务又回来了。

## 现象与误判

第一反应是前端把任务列表存进了 `localStorage`，刷新后又渲染出来。查了半天，没有。

后来在 `add_task` 里临时加了一行调试，把 `new Error().stack` 一起写进日志，才看到真相：刷新之后，**「添加任务」按钮的 click 被重新投递了一次**。而启动逻辑刚把剪贴板里的磁力链接填进输入框，于是这个 click 正好提交了它 —— 看起来就像任务「复活」了。

`DataTransfer`、表单状态、滚动位置，WebView2 在 reload 时全都会保留，还附赠一次点击。指望前端拦干净是不现实的。

## 修法：从 WebView2 层关掉

Tauri 2 提供 `with_webview`，能直接拿到 `ICoreWebView2`，改它的 `Settings`：

```rust
use webview2_com::Microsoft::Web::WebView2::Win32::*;
use windows_core::Interface;

fn harden_webview(win: &tauri::WebviewWindow) {
    let _ = win.with_webview(|webview| unsafe {
        let controller = webview.controller();
        let core = controller.CoreWebView2().unwrap();
        let settings: ICoreWebView2Settings = core.Settings().unwrap();

        settings.SetAreDefaultContextMenusEnabled(false).ok();
        settings.SetAreDevToolsEnabled(false).ok();

        // 关 F5 / Ctrl+R / Ctrl+Shift+I，得用 Settings3
        if let Ok(s3) = settings.cast::<ICoreWebView2Settings3>() {
            s3.SetAreBrowserAcceleratorKeysEnabled(false).ok();
        }
    });
}
```

在 `.setup()` 里调用一次即可。

## 两个坑

**版本必须和 wry 对齐。** `with_webview` 返回的 `controller()` 是 wry 那一侧的类型，而 `Settings()` 返回的 COM 接口来自 `webview2-com`。两者的 crate 版本对不上时，编译期就会报接口类型不匹配。当前组合是 wry 0.58.2 → `webview2-com 0.39` + `windows-core 0.62`。

**`with_webview` 的闭包跑在 webview 线程上**，里面不要再碰 `AppState`（那是主线程的状态），只用拿到的 COM 指针。

## 结果

- 空白处右键：没有菜单。
- 任务行右键：仍然是自绘的菜单（前端自己 `preventDefault` 后画的）。
- F5 / Ctrl+R：无效。
- 删除任务后刷新：不再复活。

顺带的好处是 DevTools 也关了，用户不会误按 F12 把界面拆开。调试期需要它的话，把这个函数包进 `#[cfg(debug_assertions)]` 就行。
