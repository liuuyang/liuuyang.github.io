---
name: sdcli
tagline: 同一套内核的命令行版：BT / 磁力 / B 站，一条命令跑完，可脚本化。
version: 0.1.0
platforms: [Windows x64]
size: 5.8 MB
download: https://github.com/your-name/SimpleDownloader/releases/latest
repo: https://github.com/your-name/SimpleDownloader
tags: [CLI, Rust, 自动化]
order: 2
---

`SimpleDownloader` 的命令行版，和 GUI 共用 `btcore`（BT 引擎）和 `bilicore`（B 站逻辑），所以行为完全一致，只是没有窗口。

## 用法

```powershell
sdcli <磁力链接 | .torrent | http(s) 种子> [-o 目录] [--limit 1024]
sdcli bili <视频链接 | BV 号> [-o 目录] [--qn 720|1080] [--cookie SESSDATA]
sdcli info <视频链接 | BV 号>
```

## 适合谁

- 想写个脚本批量下东西，或者塞进计划任务。
- 不想为一次下载开一个窗口。
- 追求最小核心：`--no-upnp`、`--no-dht`、`--port` 全开放。

## 注意

单任务、前台跑，Ctrl+C 直接中断。中文输出在 `cmd.exe` 里也不会乱码（启动时临时把控制台切到 UTF-8，退出还原）。
