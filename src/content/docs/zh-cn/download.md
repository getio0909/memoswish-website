---
title: "下载"
description: "下载忆刷服务端的首个预发行版，或从源码构建服务端和客户端。"
---

## 忆刷服务端 1.0.0-rc.1

[首个公开预发行版](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1)于 2026-11-28 发布，正式版 1.0 尚未发布。发行文件和容器镜像由[服务端镜像仓库](https://github.com/getio0909/memoswish-server)发布。

### Linux 压缩包

`memoswishd` 二进制文件在 Debian 12 上构建，需要 glibc 2.34 或更高版本，可在 Debian 12、Ubuntu 22.04 LTS、RHEL 9 及更新的系统上运行。

- [Linux x86_64 压缩包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz)
- [Linux aarch64 压缩包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-aarch64-unknown-linux-gnu.tar.gz)
- [CycloneDX SBOM](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.cdx.json)
- [SHA256SUMS](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/SHA256SUMS) 及其 [Sigstore 签名包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.sigstore.json)

将两个压缩包、SBOM 和 `SHA256SUMS` 下载到同一目录。先用 GitHub CLI 验证校验和文件，再校验下载的文件。通过后，解压对应架构的压缩包。

~~~sh title="Terminal"
gh attestation verify SHA256SUMS --repo getio0909/memoswish-server
sha256sum -c SHA256SUMS
~~~

解压后，按[安装服务端](../docs/install-server/)中的步骤运行。

### 容器镜像

镜像支持 `linux/amd64` 和 `linux/arm64`，并附有 SLSA 构建来源证明和 SBOM 证明。请按版本标签验证并拉取镜像。

~~~sh title="Terminal"
gh attestation verify oci://ghcr.io/getio0909/memoswish-server:1.0.0-rc.1 --repo getio0909/memoswish-server
docker pull ghcr.io/getio0909/memoswish-server:1.0.0-rc.1
~~~

要验证并拉取此次发布的确切镜像，请使用发行说明中的摘要。

~~~sh title="Terminal"
gh attestation verify oci://ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7 --repo getio0909/memoswish-server --bundle-from-oci
docker pull ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7
~~~

## 从源码构建

[完整仓库](https://github.com/getio0909/memoswish)包含服务端、Flutter 客户端的两个版本以及用户文档。服务端镜像仓库和[客户端镜像仓库](https://github.com/getio0909/memoswish-app)是从主仓库同步的只读镜像，方便只需要其中一个组件的用户。

客户端安装包仍待签名，暂未发布。目前请从源码构建客户端。

- 使用 Rust 和 Cargo [构建服务端](../docs/install-server/#从源码构建)。
- 使用 Flutter [构建 Android 客户端](../docs/android/)或[在 Linux 桌面运行客户端](../docs/quick-start/#打开信息流)。
