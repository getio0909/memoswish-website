# Memoswish 网站

[English](README.md) · [项目网站](https://getio0909.github.io/memoswish-website/)

[![Website CI](https://github.com/getio0909/memoswish-website/actions/workflows/ci.yml/badge.svg)](https://github.com/getio0909/memoswish-website/actions/workflows/ci.yml) [![Deploy website](https://github.com/getio0909/memoswish-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/getio0909/memoswish-website/actions/workflows/deploy.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

这是自托管微学习应用 Memoswish 的中英文网站源码。网站包括动画首页、学习者和运维文档、MCP 工具清单，以及 [Memoswish 完整仓库](https://github.com/getio0909/memoswish)入口。Astro 生成静态 HTML，Starlight 提供文档框架，Expressive Code 渲染代码，Pagefind 生成站内搜索索引。字体和图片随站点一起发布。

## 本地开发与验证

使用 Node.js 24 和 npm，在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开 Astro 输出的本地地址，地址里的项目子路径要保留。依次验证类型、构建结果、站内链接和打包资源，之后就能在预览中测试完整的搜索索引：

```sh
npm run check
npm run build
npm run check:links
npm run check:assets
npm run check:font
npm run preview
```

## 部署

在仓库 **Settings → Pages** 中选择 **GitHub Actions**。推送到 `main` 后，工作流会构建并检查 `dist/`，然后上传 Pages 制品并部署。项目网址为 <https://getio0909.github.io/memoswish-website/>。私密漏洞报告可以在仓库的安全设置中启用。

如果要部署到自有域名的根路径，需要先在 Pages 中配置域名和 DNS，再把仓库变量 `SITE_URL` 设为站点源地址，把 `BASE_PATH` 设为 `/`。本地测试时，在同一个终端里导出这两个变量，再构建、检查链接并预览。

## 内容目录与翻译

- `src/pages/` 存放中英文首页路由，两者共用 `src/components/Home.astro` 以及 `src/components/Pile.astro` 里那叠可以翻的卡片。
- `src/content/docs/` 存放英文 Markdown；简体中文放在 `src/content/docs/zh-cn/`，相对路径与英文一致。其中的 `docs/` 对应文档网址，下载、社区等项目页面与它并列。
- `src/components/` 和 `src/styles/` 存放 Starlight 自定义组件、布局、字体和主题变量，`public/` 存放项目图标和分享图。
- `astro.config.mjs` 定义语言、侧栏分组和部署路径，`scripts/check-links.mjs` 检查构建后的站内链接与锚点。

标题、标签和按钮用的是 App 的手写字体霞鹜文楷 Lite，只保留网站用到的字。`check:font` 提示缺字时，运行 `npm run build && npm run font` 并提交新文件；这一步会从 Memoswish 仓库下载完整字体。

修改 Expressive Code 主题配置后，运行一次 `npm run build -- --force`，刷新缓存中的 Markdown 渲染结果。

新增指南时，在两个语言目录中创建同路径的 Markdown 文件，并翻译 `title`、`description`、标题和正文。然后在对应的侧栏分组中添加一次英文 slug。内部链接以发布后的页面地址为基准，目录网址以斜杠结尾。代码围栏要标明语言并设置 `title="文件名"`。最后预览两个语言版本，再执行上述验证命令。

## 贡献与许可

请参阅[贡献指南](CONTRIBUTING.md)、[支持说明](SUPPORT.md)、[维护者说明](MAINTAINERS.md)、[社区行为准则](CODE_OF_CONDUCT.md)（[官方简体中文译本](https://www.contributor-covenant.org/zh-cn/version/2/1/code_of_conduct/)）和[安全报告说明](SECURITY.md)。网站采用 [Apache-2.0](LICENSE) 许可（第三方声明见 [third-party.txt](public/licenses/third-party.txt)）。仓库中的品牌图稿同样采用该许可证。根据其第 6 条，该许可证不授予将 Memoswish 名称或标志用作商标的权利。
