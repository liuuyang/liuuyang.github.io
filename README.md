# 工具箱 · 静态站

自己做的小工具 + 踩坑文章。Astro 5，纯静态，没有后台、没有数据库、没有前端框架。

```
npm install       # 第一次
npm run dev       # 本地预览 http://localhost:4321
npm run build     # 产物在 dist/
npm run preview   # 预览构建结果
```

## 目录

```
src/
  content/blog/*.md        文章：一篇一个文件，文件名就是 URL 里的 slug
  content/tools/*.md       工具：同上，字段在 content.config.ts 里定义
  layouts/Base.astro       全站外壳（顶栏、页脚、样式引入）
  pages/
    index.astro            首页：工具卡片 + 最近 5 篇
    tools/index.astro      工具列表
    tools/[slug].astro     工具详情（下载按钮、规格表、正文）
    blog/index.astro       文章列表
    blog/[slug].astro      文章页
    tags/[tag].astro       标签页（tag 自动从文章 frontmatter 收集）
    rss.xml.ts             RSS（手写 XML，没加依赖）
  styles/global.css        全站样式，深色
public/favicon.svg         站点图标
```

## 加一篇新文章

在 `src/content/blog/` 新建 `my-post.md`：

```markdown
---
title: 标题
description: 一句话摘要（会出现在 RSS 和 meta 里）
pubDate: 2026-12-20
tags: [Rust, Tauri]
draft: false
---

正文用 Markdown 写。
```

`draft: true` 的文章不会出现在列表里、也不会生成页面。

## 加一个新工具

在 `src/content/tools/` 新建 `my-tool.md`：

```markdown
---
name: MyTool
tagline: 一句话说清它是干什么的
version: 0.1.0
platforms: [Windows x64]
size: 6.2 MB
download: https://github.com/<用户名>/<仓库>/releases/latest
repo: https://github.com/<用户名>/<仓库>
tags: [Rust]
order: 3
---

工具介绍、特性、已知限制……
```

`order` 控制列表顺序，数字小的在前。

**下载链接建议指向 GitHub Releases**，不要把小工具二进制塞进站点仓库：Releases 免费、有版本、能看下载次数，仓库也不会越来越胖。

## 部署到 GitHub Pages（不花钱、不需要服务器）

1. 建一个仓库，命名随意（比如 `toolbox`）。
2. 把本目录推上去（`node_modules`、`dist` 已在 `.gitignore` 里）。
3. 打开仓库 **Settings → Pages → Build and deployment → Source**，选 **GitHub Actions**。
4. 改 `astro.config.mjs` 里的 `site`：
   - 仓库名叫 `<用户名>.github.io` → `site: 'https://<用户名>.github.io'`
   - 其它仓库名 → `site: 'https://<用户名>.github.io/<仓库名>'`，同时加上 `base: '/<仓库名>'`
5. push 到 `main`，`.github/workflows/deploy.yml` 会自动构建并发布，地址是 `https://<用户名>.github.io/`。

以后换自有域名：在 Pages 里填 Custom domain，再把 `site` 改成域名即可，页面里的链接都是相对/绝对自动生成。

## 国内访问的实话

GitHub Pages 在国内时快时慢、偶尔会打不开，Cloudflare Pages 也一样。真要稳定只有一条路：**域名备案 + 国内对象存储的静态网站托管**（阿里云 OSS / 腾讯 COS），把 `dist/` 整个上传，再挂 CDN。成本一年几十块，速度差别很明显。

可以先在 GitHub Pages 上跑起来，等内容攒够了再迁 —— 反正是静态文件，搬家就是删旧传新。
