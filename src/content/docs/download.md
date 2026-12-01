---
title: "Download"
description: "Download the first Memoswish Server pre-release or build the server and app from source."
---

## Memoswish Server 1.0.0-rc.1

[The first public pre-release](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1) was published on 2026-11-28, ahead of the final 1.0 release. The [server mirror](https://github.com/getio0909/memoswish-server) publishes the release files and container image.

### Linux tarballs

The `memoswishd` binaries are built on Debian 12 and need glibc 2.34 or later, so they run on Debian 12, Ubuntu 22.04 LTS, RHEL 9 and newer.

- [Linux x86_64 tarball](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz)
- [Linux aarch64 tarball](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-aarch64-unknown-linux-gnu.tar.gz)
- [CycloneDX SBOM](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.cdx.json)
- [SHA256SUMS](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/SHA256SUMS) and its [Sigstore bundle](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.sigstore.json)

Save both tarballs, the SBOM and `SHA256SUMS` in the same directory. Verify the checksum file with GitHub CLI, then check the downloads before extracting the tarball for your architecture.

~~~sh title="Terminal"
gh attestation verify SHA256SUMS --repo getio0909/memoswish-server
sha256sum -c SHA256SUMS
~~~

See [Install the server](../docs/install-server/) to run the extracted binary.

### Container image

The image supports `linux/amd64` and `linux/arm64` and has SLSA provenance and SBOM attestations. To verify and pull the version tag, run the following commands.

~~~sh title="Terminal"
gh attestation verify oci://ghcr.io/getio0909/memoswish-server:1.0.0-rc.1 --repo getio0909/memoswish-server
docker pull ghcr.io/getio0909/memoswish-server:1.0.0-rc.1
~~~

Use the digest from the release notes to verify and pull the exact published image.

~~~sh title="Terminal"
gh attestation verify oci://ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7 --repo getio0909/memoswish-server --bundle-from-oci
docker pull ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7
~~~

## Build from source

The [full repository](https://github.com/getio0909/memoswish) contains the server, both Flutter app editions and the user docs. If you need only one component, use the server mirror or [app mirror](https://github.com/getio0909/memoswish-app); both are read-only mirrors synced from the main repository.

App packages are unavailable while signing is pending. For now, build the app from source.

- [Build the server](../docs/install-server/#build-from-source) with Rust and Cargo.
- [Build the Android app](../docs/android/) or [run the app on a Linux desktop](../docs/quick-start/#open-the-feed) with Flutter.
