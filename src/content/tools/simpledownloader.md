---
name: SimpleDownloader
tagline: BT / 磁力 / B 站视频下载器，Tauri 2 + Rust，单文件 8.7 MB。
version: 0.1.0
platforms: [Windows x64]
size: 8.7 MB
download: https://github.com/your-name/SimpleDownloader/releases/latest
repo: https://github.com/your-name/SimpleDownloader
tags: [Rust, Tauri, BT, 下载]
order: 1
---

一个能同时处理 **BT 种子 / 磁力链接** 和 **B 站网页视频** 的桌面下载器。核心是 librqbit（Rust 写的 BT 引擎），界面用 Tauri 2 + 纯静态 HTML，没有 npm、没有前端框架。

## 它解决的问题

- 现有的 BT 客户端要么带广告和会员，要么界面重得像半个系统；只想挂个种子下载，不想装一整套东西。
- B 站的第三方解析站要排队、要扫码、还限速；其实接口都在，自己调一遍就行。
- 两件事合到一个界面里：磁力粘贴即加，视频链接复制后在添加栏里自动识别。

## 主要特性

- **单文件免安装**，依赖系统自带的 WebView2，不写注册表。
- 磁力链接会先占一个「等待元数据」的任务槽，死种随时能删，不会卡住界面。
- 重复下载同一内容先校验再复用，不会产生 `xxx (1).mp4`。
- B 站默认 720P（音画已混流，不需要 ffmpeg），1080P 需要登录 cookie + ffmpeg，程序会自己找。
- 浏览器行为全部关掉：没有右键菜单、没有 F5 刷新、没有 DevTools。

## 已知限制

- 只支持 B 站，没有通用解析。
- 任务列表存在内存里，关掉程序就清空（已下载的文件还在，重新添加会校验续传）。
- 限速是全局的，不能按任务设。
