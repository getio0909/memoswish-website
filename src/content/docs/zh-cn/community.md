---
title: "社区"
description: "发现并试学社区卡组，或参与忆刷项目。"
---

## 浏览公共社区

如果客户端在构建时配置了社区服务器，打开应用后会默认进入公共社区。访客可以浏览公开信息流，也可以搜索。想把卡组加入学习库、关注卡组或发布内容时，再登录或注册。公共实例在容量允许时开放自助注册，无需邀请码。你也可以[连接自己部署的服务器](../docs/connect/)。

登录后，在 **我的 → 设置 → 学习偏好** 中开启 **只看自己的知识**，学习信息流就会隐藏社区预览。这个开关的设置保存在账户中。你还可以[授权 MCP 客户端](../docs/mcp/)访问自己的工作区。

## 搜索和试学卡组

在 **社区** 中，可以搜 `git log` 这样的命令，也可以搜主题或卡片中的文字，答案里的内容同样搜得到。搜索结果可以显示命中的卡片数，以及匹配的文字或代码片段。不登录也能搜索。

打开卡组后，标题下方有一句话说明能学到什么。**试学 3 张** 最多展示三张示例卡片。左右滑动或使用上一张、下一张来切换，轻点卡面即可翻转。试学不计入学习进度，之后加入该卡组也一样。展开 **来源与许可**，可以查看完整简介、来源、署名和版本说明。关注卡组、复制链接、报告整个版本等操作在 **更多** 中。

在支持逐卡报告的服务器上，可以从卡片菜单选择 **报告此卡问题**，登录后提交。报告会指向你看到的公开卡组版本以及其中的这张卡片。补充说明为选填，仅供实例管理员查看。

## 加入卡组或更新副本

点 **开始学习**，即可把卡组复制到自己的工作区。加入前，如果已有同源副本或卡片大量重叠的卡组，应用会给出提示。检查范围仅包括所选工作区中属于你账户的卡组。你可以打开已有卡组、取消，或选择 **仍然加入**。

作者发布新版本后，在支持这项功能的服务器上，工作区所有者可以点 **更新**，直接更新原有副本并保留复习历史。确认前可以逐张查看哪些卡片会新增、修改、归档或保留本地版本。修改项会展示更新前后的文字或代码片段，以及语言或标签的变化。归档的卡片会退出学习信息流，复习历史会保留。有权限的管理员和编辑者可将新版另存为独立副本。

## 社区卡组

**Linux 速记** 介绍常用 Linux 命令。文件与目录主题涵盖识别文件类型、列出目录内容和查找文件。例如，`find . -type f` 会递归列出当前目录下的普通文件。

**即将推出**

- 含国际音标（IPA）的英语高频词卡组，以及英语句型卡组。
- 中文 HSK 1 卡组。

## 参与贡献

忆刷作为单一的 Apache-2.0 开源产品持续公开开发，不设商业版。[忆刷完整仓库](https://github.com/getio0909/memoswish)包含服务端、Flutter 客户端和用户文档。[服务端镜像仓库](https://github.com/getio0909/memoswish-server)和[客户端镜像仓库](https://github.com/getio0909/memoswish-app)是从主仓库同步的只读镜像。普通产品问题和讨论请提交到主仓库。在完成单一公开上游切换（OPEN7）前，所有代码变更均经由唯一可写上游合入后再同步至公开仓库，公开代码仓库暂不接收直接的 Pull Request。贡献按 Apache-2.0（第 5 条，inbound equals outbound）接收，DCO sign-off 自愿，无需签署 CLA。

参与项目开发，请参阅[项目贡献指南](https://github.com/getio0909/memoswish/blob/main/CONTRIBUTING.md)和[社区行为准则](https://github.com/getio0909/memoswish/blob/main/CODE_OF_CONDUCT.md)。如需修改网站文字、翻译或导航，欢迎提交仅涉及网站的 Pull Request，详见[网站贡献指南](https://github.com/getio0909/memoswish-website/blob/main/CONTRIBUTING.md)。

## 报告问题

- 服务端、客户端和项目文档的缺陷或功能请求，请提交到[项目 Issue](https://github.com/getio0909/memoswish/issues)，并附上版本和复现步骤。
- 一般问题、使用反馈或设计讨论，请前往[项目 Discussions](https://github.com/getio0909/memoswish/discussions)。
- 本站的问题，请提交到[网站 Issue](https://github.com/getio0909/memoswish-website/issues)（也欢迎提交仅涉及网站的 Pull Request），并附上出问题的页面地址。

## 私下报告安全问题

请通过受影响仓库的私密表单提交漏洞，并注明受影响的版本或提交以及影响范围。请勿在公开 Issue 中披露漏洞细节或凭据。

| 仓库 | 私密报告 | 安全政策 |
| --- | --- | --- |
| memoswish | [私下报告](https://github.com/getio0909/memoswish/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish/blob/main/SECURITY.md) |
| memoswish-server | [私下报告](https://github.com/getio0909/memoswish-server/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish-server/blob/main/SECURITY.md) |
| memoswish-app | [私下报告](https://github.com/getio0909/memoswish-app/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish-app/blob/main/SECURITY.md) |
| memoswish-website | [私下报告](https://github.com/getio0909/memoswish-website/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish-website/blob/main/SECURITY.md) |

报告由公开项目账号 `getio0909` 作为单维护者尽力处理。当前公开服务端版本为 v1.0.0-rc.1。1.0.0 通过资格验证后，维护对象为最新 `1.x` 版本（随最新 `1.x` 次版本前移，不承诺旧次版本回补、响应时限或固定维护期限）。
