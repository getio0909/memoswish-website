---
title: "变更记录"
description: "公开服务端候选版与暂存的 1.0.0 预览说明。"
---

## 1.0.0 预览 · 资格待验

暂存版本为服务端 `1.0.0`、客户端 `1.0.0+2`（Android `versionName 1.0.0`、`versionCode 2`）和 HTTP JSON 协议 `2.22.0`。社区版客户端连接自托管服务端。目前可下载服务端 RC，签名社区版 APK 尚未公开。

- **Tier 1，资格待验。** Linux x86_64 压缩包（单实例 SQLite 或 PostgreSQL，配本地资产）及 Android 签名社区版 APK。
- **Tier 2，尽力支持，不在 E4 资格验证范围内。** Linux aarch64 压缩包和 GHCR 的 `linux/amd64`、`linux/arm64` 镜像。部署和恢复工具随对应制品分级。

计划从 RC 升至 1.0.0 时，先停写，用 RC 工具冷备份，并保留原密钥和二进制。正式制品公开后，先按实际数据库类型恢复一份隔离副本，演练升级。[服务端升级步骤](../docs/upgrading/) · [Android 更新](../docs/android/)

### 已知限制

Anki 导入只支持部分旧格式、模板和媒体。批量语音任务可能仅部分成功。不同设备上的草稿不会自动合并。账户导出在内存中组装，无法保证 SQL 与媒体处于同一时点。PostgreSQL 恢复分步提交数据库和文件。

预览范围为自托管部署。托管服务、支付、应用商店、iOS 和桌面发行版、macOS/Windows 服务端安装包、S3/Redis/高可用、特定身份提供方及设备实际音频表现均不在范围内。

## 1.0.0-rc.1（2026-11-28）

[首个公开服务端 RC](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1) 提供两个架构的 Linux 压缩包、SBOM、校验清单和来源证明。[下载页](../download/)列出容器索引的固定摘要。

## 源码历史

- [项目提交记录](https://github.com/getio0909/memoswish/commits/main/)涵盖服务端、客户端和用户文档。
- [网站提交记录](https://github.com/getio0909/memoswish-website/commits/main/)涵盖本站及其译文。
