---
title: "下载"
description: "查找 Android 签名 APK 和自托管服务端的发行版本，并校验下载文件。"
---

## Android

请到[客户端 Releases](https://github.com/getio0909/memoswish-app/releases/latest) 下载 1.1.0 的社区签名 APK `memoswish-1.1.0-community.apk`（`com.memoswish.app`）、`SHA256SUMS` 和来源证明包 `memoswish-1.1.0.sigstore.json`。

Android 社区版默认打开公共实例。开放注册时，可以在网页[注册](https://www.nextarete.com/memoswish/signup)，也可以在客户端注册。你也可以[自行部署服务端](../docs/install-server/)，然后让客户端连接自己的服务器。

### 验证 APK

从同一个客户端发行版本下载 APK 和 `SHA256SUMS` 校验清单，放入一个新目录。打开终端，进入该目录，使用支持来源证明的 GitHub CLI 验证清单，再校验下载的文件。

~~~sh title="Terminal"
gh attestation verify SHA256SUMS --repo getio0909/memoswish-app &&
  sha256sum -c SHA256SUMS
~~~

签名证书 SHA-256 应为 `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b`。[Android 指南](../docs/android/)列出了签名和包信息检查、安装步骤及源码构建方法。

## 自托管服务端

请到[服务端 Releases](https://github.com/getio0909/memoswish-server/releases/latest) 查找 1.1.0 的 Linux 压缩包 `memoswishd-1.1.0-x86_64-unknown-linux-gnu.tar.gz` 和 `memoswishd-1.1.0-aarch64-unknown-linux-gnu.tar.gz`，以及配套的部署及恢复工具、校验和、CycloneDX SBOM 和来源证明。请按对应版本的清单核验文件。客户端和服务端的文件请分开存放，因为两边的校验清单都叫 `SHA256SUMS`。

<div class="doc-table" tabindex="0" role="region" aria-label="1.1.0 支持级别">

| 制品 | 1.1.0 支持范围 |
| --- | --- |
| Linux x86_64 压缩包 | Tier 1，适用于 SQLite 或 PostgreSQL 配本地资产的单实例部署。 |
| Linux aarch64 压缩包 | Tier 2，尽力支持。 |
| GHCR `linux/amd64` 和 `linux/arm64` 镜像 | Tier 2，尽力支持。参见 [Compose 指南](../docs/compose/)。 |
| Android 社区签名 APK | Tier 1。 |

</div>

部署及恢复工具的支持级别与配套的服务端制品一致。升级说明见 [1.1.0 发行说明](../changelog/)。

### 验证服务端下载

请在空目录中操作。发布附件可匿名下载。示例下载 x86_64 压缩包和部署工具包；使用 aarch64 时，请替换文件名。

~~~sh title="Terminal"
mkdir server-1.1.0 && cd server-1.1.0
version=1.1.0
base=https://github.com/getio0909/memoswish-server/releases/download/v$version
for file in SHA256SUMS provenance.sigstore.json "memoswishd-$version-x86_64-unknown-linux-gnu.tar.gz" \
  memoswish-deployment-helpers.tar.gz; do
  curl -q -fLsS --retry 2 -O "$base/$file" || exit 1
done
~~~

请在同一个终端中使用支持来源证明的新版 GitHub CLI，并先用 `gh auth login` 登录。下列命令会把清单的签名证书限定到公开服务端仓库的发布工作流、标签和提交。`--ignore-missing` 会跳过未下载的清单条目。确认来源验证成功、已下载的文件均为 `OK` 后再继续。

~~~sh title="Terminal"
repo=getio0909/memoswish-server
ref=refs/tags/v1.1.0
commit=472269285a67e1d85a1776440929adf7a5da4c13
verify() {
  gh attestation verify "$@" --repo "$repo" \
    --cert-identity "https://github.com/$repo/.github/workflows/release.yml@$ref" \
    --source-ref "$ref" --source-digest "$commit"
}
verify SHA256SUMS --bundle provenance.sigstore.json &&
  sha256sum -c --ignore-missing SHA256SUMS
~~~

接下来可以[安装服务端](../docs/install-server/)，或跟随[快速开始](../docs/quick-start/)在本机试用。

### 按摘要验证容器镜像

请沿用上面的 `verify` 函数。除了登录 GitHub CLI，还需用有软件包读取权限的凭据在容器客户端登录 `ghcr.io`。下面的摘要对应 1.1.0 多架构镜像索引。

~~~sh title="Terminal"
image=ghcr.io/getio0909/memoswish-server@sha256:7132e0d9a23b67848bc6682652361da1a46014f58490f44cf6bf6b566d69a2dc
verify "oci://$image" --bundle-from-oci && docker pull "$image"
~~~

## 此前的服务端候选版

此前的[服务端候选版 v1.0.0-rc.1](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1) 提供 Linux 压缩包、[CycloneDX SBOM](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.cdx.json)、[校验清单](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/SHA256SUMS)和 [Sigstore 签名包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.sigstore.json)。

### 验证上一版 Linux 候选文件

请在空目录中操作。发布附件可匿名下载。要逐项核对 RC 校验清单，需要下载两个架构的压缩包和 CycloneDX SBOM。

~~~sh title="Terminal"
mkdir server-rc && cd server-rc
version=1.0.0-rc.1
base=https://github.com/getio0909/memoswish-server/releases/download/v$version
for file in SHA256SUMS "memoswishd-$version.sigstore.json" "memoswishd-$version.cdx.json" \
  "memoswishd-$version-x86_64-unknown-linux-gnu.tar.gz" "memoswishd-$version-aarch64-unknown-linux-gnu.tar.gz"; do
  curl -q -fLsS --retry 2 -O "$base/$file" || exit 1
done
~~~

请在同一个终端中使用支持来源证明的新版 GitHub CLI。访问 GitHub API 前，先用 `gh auth login` 登录。下列命令会把清单的签名证书限定到公开服务端仓库的发布工作流、标签和固定提交。确认来源验证成功、全部校验和均为 `OK` 后再解压。最后一条命令直接验证 x86_64 压缩包；使用 aarch64 时，请替换文件名。

~~~sh title="Terminal"
repo=getio0909/memoswish-server
ref=refs/tags/v1.0.0-rc.1
commit=72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c
verify() {
  gh attestation verify "$@" --repo "$repo" \
    --cert-identity "https://github.com/$repo/.github/workflows/release.yml@$ref" \
    --source-ref "$ref" --source-digest "$commit"
}
verify SHA256SUMS --bundle "memoswishd-$version.sigstore.json" &&
  sha256sum -c SHA256SUMS &&
  verify "memoswishd-$version-x86_64-unknown-linux-gnu.tar.gz" --bundle "memoswishd-$version.sigstore.json"
~~~

这些步骤仅用于在[升级](../docs/upgrading/)前核对已有的 RC 安装。

### 按摘要验证上一版 RC 容器镜像

请沿用上面的 `verify` 函数。GitHub CLI 验证 OCI 镜像时需要注册表凭据：除了登录 GitHub CLI，还需用有软件包读取权限的凭据在容器客户端登录 `ghcr.io`。下面的摘要指向 RC 多架构镜像索引。

~~~sh title="Terminal"
image=ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7
verify "oci://$image" --bundle-from-oci && docker pull "$image"
~~~

Tier 2 镜像的部署方法见 [Compose 指南](../docs/compose/)。验证其他服务端版本时，请使用该版本公布的制品清单、工作流身份、标签、源码提交、来源证明包及 OCI 摘要。
