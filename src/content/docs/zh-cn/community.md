---
title: "社区"
description: "发现并试学社区卡组，或参与 Memoswish 项目。"
---

## 浏览公共社区

Android 社区签名版默认打开公共实例。访客可以浏览公开信息流，也可以搜索。要加入、关注或发布卡组，请先登录或[注册](https://www.nextarete.com/memoswish/signup)。托管实例开放注册时，网页和客户端均可注册。注册只需填写邮箱、密码和名字，并勾选两项：已阅读隐私告知并接受服务条款，以及自己已成年且所在地区受支持。这些确认会与账户一并保存。你也可以[连接自己部署的服务器](../docs/connect/)。

## 逐张浏览社区卡片

登录后，点社区页右上角的**…**，选**一张张浏览卡片**，可以逐张滑动公开卡组中的卡片。布局和学习卡一样，可以直接加入卡组、继续学习已加入的卡组，或更新自己的副本。与当前界面语言匹配的卡组排在前面。浏览不计入复习，只有加入的卡组才会进入学习。这需要 1.3.0 服务端，连接旧版服务端时请使用卡组列表。

在 **我的 → 设置** 中关闭 **显示社区**，即可不再显示社区内容。已加入的卡组仍在学习中。这项设置保存在账户中。你还可以[授权 MCP 客户端](../docs/mcp/)访问自己的工作区。

## 搜索和试学卡组

在 **社区** 中，可以搜 `git log` 这样的命令，也可以搜主题或卡片中的文字，答案里的内容同样搜得到。搜索结果可以显示命中的卡片数，以及匹配的文字或代码片段。不登录也能搜索。

登录后，卡组列表先显示最多人学的卡组，点**最多人学**可以改为**最新**。这需要 1.4.0 服务端。

打开卡组后，标题下方有一句话说明能学到什么。**试学 3 张** 最多展示三张示例卡片。左右滑动或使用上一张、下一张来切换，轻点卡面即可翻转。试学不计入学习进度，之后加入该卡组也一样。展开 **来源与许可**，可以查看完整简介、来源、署名和版本说明。点顶部的分享图标，可以用手机上的任意应用发送卡组链接。链接打开的网页先显示问题，点开才看答案。关注卡组、复制链接、举报卡组等操作在右上角的 **…** 菜单中。

在支持逐卡报告的服务器上，可以点卡片上方的小旗，或从卡片菜单选择 **报告此卡问题**，登录后提交。报告会指向你看到的公开卡组版本以及其中的这张卡片。补充说明为选填，仅供实例管理员查看。

## 加入卡组或更新副本

想一次加入多个卡组，请点右上角的**…**，选**选几个一起加入**，或长按一个卡组，最多可选 20 个。没能加入的卡组会保持选中并说明原因，可以直接重试。和已有卡片重复的卡组需要单独加入。

点 **加入学习**，即可把卡组复制到自己的工作区。加入前，如果已有同源副本或卡片大量重叠的卡组，应用会给出提示。检查范围仅包括所选工作区中属于你账户的卡组。你可以打开已有卡组、取消，或选择 **仍然加入**。

作者发布新版本后，在支持这项功能的服务器上，工作区所有者可以点 **更新**，直接更新原有副本并保留复习历史。确认前可以逐张查看哪些卡片会新增、修改、归档或保留本地版本。修改项会展示更新前后的文字或代码片段，以及语言或标签的变化。归档的卡片会退出学习信息流，复习历史会保留。有权限的管理员和编辑者可将新版另存为独立副本。

## 恢复隐藏的卡组或取消屏蔽作者

打开 **我的 → 设置 → 隐藏的卡组和作者**，可以重新显示卡组或取消屏蔽作者。列表显示卡组标题和作者名称，连接 1.2.0 之前的服务端时显示 ID。

## 公开自己的卡组

1. 在**我的内容**中打开卡组，点右上角的**…**，选**公开到社区**。
2. 写一句能学到什么，再说明卡片来源。自己写的卡片点一下就行，其他来源要写明出处、作者和许可。
3. 检查所有人会看到的卡片，然后公开。完成后可以直接分享链接。

每个卡组最多公开 100 张卡片。再次公开同一个卡组时，会更新原来那一份，不会多出一份。**我的 → 公开的卡组**列出你公开过的卡组和别人反馈的问题，这个列表需要 1.5.0 服务端。

想收回时，在社区中打开这个卡组，从**…**菜单选**停止公开**。之后新的学习者无法再找到或加入它。

## 社区卡组

公共实例的卡组包括 20 套英语词汇卡组、3 套英语句型卡组，以及 10 套带发音录音的 HSK 一级卡组。

**Linux 速记** 介绍常用 Linux 命令。文件与目录主题涵盖识别文件类型、列出目录内容和查找文件。例如，`find . -type f` 会递归列出当前目录下的普通文件。

## 参与贡献

Memoswish 作为单一的 Apache-2.0 开源产品持续公开开发，不设商业版。[Memoswish 完整仓库](https://github.com/getio0909/memoswish)包含服务端、Flutter 客户端和用户文档。[服务端镜像仓库](https://github.com/getio0909/memoswish-server)和[客户端镜像仓库](https://github.com/getio0909/memoswish-app)是从主仓库同步的只读镜像。普通产品问题和讨论请提交到主仓库。在完成单一公开上游切换（OPEN7）前，所有代码变更均经由唯一可写上游合入后再同步至公开仓库，公开代码仓库暂不接收直接的 Pull Request。贡献按 Apache-2.0（第 5 条，inbound equals outbound）接收，DCO sign-off 自愿，无需签署 CLA。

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

公开项目账号 `getio0909` 尽力处理报告并维护最新的 `1.x` 版本。
