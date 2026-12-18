---
name: slrec
tagline: B 站直播录制 + 静音切片 + 批量转 MP4，单文件 CLI，1.7 MB。
version: 0.1.1
platforms: [Windows x64]
size: 1.7 MB
download: https://github.com/liuuyang/slrec/releases/latest
repo: https://github.com/liuuyang/slrec
tags: [Rust, CLI, 直播, ffmpeg]
order: 2
---

给直播间做切片，第一步是先把画面稳定地录下来。现成的工具要么是 GUI 全家桶，要么录完还得手动拖进剪辑软件找高潮。`slrec` 只干三件事：**录、切、转**，一个 exe 加系统里的 ffmpeg。

## 它解决的问题

- 直播只有一次，错过就没了；挂着录一整晚，第二天面对 8 个小时的素材不知道从哪看起。
- 网页录制插件一断线就整个停掉，B 站的流地址还带 token，旧地址重连必然失败。
- 录下来的 flv 剪辑软件不认，还得挨个转 mp4。

## 主要特性

- **断线自己接**：ffmpeg 一退出就重新调接口拿新地址，不是拿旧 URL 硬重试。
- **默认 1080P 是硬门槛**：拿不到 400 档就报错退出，不会悄悄给你录成 720P（要凑合得显式加 `--allow-lower`）。
- **按时间分段**，默认半小时一段，单文件不会大到打不开。
- **静音切片**：扫音量找冷场，把有声音的段落切出来，`-c copy` 不重编码，几分钟的活几秒出。
- **批量转 MP4**：`copy` 无损、`x264` / `x265` / `nvenc` 重编码；GTX 960 上 nvenc 转 20 秒素材只要 4.6 秒。
- **cookie 不进命令行**：复制 SESSDATA 后跑 `slrec login`，读剪贴板、写配置、当场验证登录态。

## 怎么用

```
slrec login                  # 复制 SESSDATA 后直接跑，会告诉你 isLogin 是 true 还是 false
slrec record 6 --wait        # 没开播就蹲着，开播自动开录
slrec clip D:\rec\6\xxx.flv  # 切掉冷场
slrec convert D:\rec\6       # 整目录转 mp4
```

配置在 exe 同目录的 `slrec.json`，改画质、存哪、分段长度都不用记参数。

## 已知限制

- 只做 B 站；抖音要 `a_bogus` 签名、Twitch 要走 GQL，不是改一行的事。
- 需要系统里有 ffmpeg，默认去 `D:\dev\ffmpeg` 找，也可以用 `--ffmpeg` 指。
- B 站 CDN 偶尔几十秒断一次，属正常现象——断了会接上，代价是一个文件被切成几段。
- 没有自动剪辑：挑高潮还是得自己看，工具只负责把冷场先切掉。
