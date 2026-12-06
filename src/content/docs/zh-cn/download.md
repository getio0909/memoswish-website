---
title: "下载"
description: "获取公开的服务端候选版，并验证下载文件和容器镜像。"
---

忆刷作为单一的 Apache-2.0 开源产品持续公开开发，1.0.0 通过资格验证后由单维护者对最新 `1.x` 版本尽力维护。目前可下载[忆刷服务端 v1.0.0-rc.1](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1)。[1.0.0 预览版](../changelog/)已暂存，尚待资格验证。最终 `1.0.0` 官方二进制文件与签名 Android APK 将在资格验证并推广后仅通过 GitHub Releases 和 GHCR 分发（不上架 Google Play、F-Droid、App Store 或其他应用商店）。Android APK 尚未公开下载。

<div class="doc-table" tabindex="0" role="region" aria-label="下载选项及支持级别">

| 制品 | 可用版本与 1.0.0 的支持范围 |
| --- | --- |
| [Linux x86_64 压缩包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz) | 可下载服务端 RC。Tier 1，资格待验。x86_64 的最低支持环境为 glibc 2.36（Debian 12 Bookworm）。 |
| [Linux aarch64 压缩包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-aarch64-unknown-linux-gnu.tar.gz) | 可下载服务端 RC。Tier 2，尽力支持，不在 E4 资格验证范围内。 |
| GHCR `linux/amd64` 和 `linux/arm64` | 两个平台均提供 RC 镜像，均为 Tier 2，尽力支持，不在 E4 资格验证范围内。 |
| [Android 签名 APK（`com.memoswish.app`）](../docs/android/) | Tier 1，资格待验。目前可自行从源码构建客户端。 |

</div>

部署及恢复工具的支持级别与配套的服务端制品一致。

RC 还提供 [CycloneDX SBOM](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.cdx.json)、[校验清单](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/SHA256SUMS)和 [Sigstore 签名包](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.sigstore.json)。

## 验证 Linux 下载文件

请在空目录中操作。发布附件可匿名下载。要逐项核对校验清单，需要下载两个架构的压缩包和 CycloneDX SBOM。今后的客户端附件请另存到其他目录，因为两个仓库的清单都叫 `SHA256SUMS`。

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

接下来可以[安装服务端](../docs/install-server/)，或跟随[快速开始](../docs/quick-start/)在本机试用。

## 按摘要验证容器镜像

请沿用上面的 `verify` 函数。GitHub CLI 验证 OCI 镜像时需要注册表凭据：除了登录 GitHub CLI，还需用有软件包读取权限的凭据在容器客户端登录 `ghcr.io`。下面的摘要指向 RC 多架构镜像索引。

~~~sh title="Terminal"
image=ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7
verify "oci://$image" --bundle-from-oci && docker pull "$image"
~~~

Tier 2 镜像的部署方法见 [Compose 指南](../docs/compose/)。1.0.0 推广后，请另建下载目录，对照正式服务端清单，将 `version` 设为 `1.0.0`、`ref` 设为 `refs/tags/v1.0.0`、`commit` 设为公布的**服务端**提交，再调用 `verify`。请用正式版自己的签名包核验清单，用 `sha256sum -c SHA256SUMS` 检查清单内的全部文件，有直接来源证明的制品还要单独验证。容器请使用正式版 OCI 索引摘要，并核对清单中所选平台的子清单摘要。

## Android 与源码构建

计划中的单一签名 Android APK（`com.memoswish.app`）仅通过[客户端 Releases](https://github.com/getio0909/memoswish-app/releases)分发（不上架 Google Play、F-Droid 或其他应用商店）。公开后，侧载前请核验来源、包名及签名证书 SHA-256 `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b`。[Android 安装指南](../docs/android/)列出了验证命令，也说明了目前如何构建调试版。你还可以使用[完整源码](https://github.com/getio0909/memoswish)[构建服务端](../docs/install-server/#从源码构建)或[运行 Linux 开发客户端](../docs/quick-start/#打开信息流)。
