---
title: "Changelog"
description: "Public server release candidate and staged 1.0.0 preview."
---

## 1.0.0 preview · qualification pending

The staged versions are server `1.0.0`, app `1.0.0+2` (Android `versionName 1.0.0`, `versionCode 2`) and HTTP JSON protocol `2.22.0`. Memoswish is developed continuously as one Apache-2.0 open-source product, and the app connects to a self-hosted server. The public download is still the server RC. The signed Android APK (`com.memoswish.app`) is not yet available for public download.

- **Tier 1, qualification pending.** The Linux x86_64 tarball, running as a single instance with SQLite or PostgreSQL and local assets, and the signed Android APK (`com.memoswish.app`).
- **Tier 2, best effort, outside E4 qualification.** The Linux aarch64 tarball and both GHCR platforms, `linux/amd64` and `linux/arm64`. Deployment and recovery materials follow their parent artifact.

For the planned RC → 1.0.0 upgrade, stop all writers and take a cold backup with the RC tools. Keep the original secrets and binary. Once the final artifacts are public, rehearse the upgrade on an isolated restore of your backend. [Upgrade procedure](../docs/upgrading/) · [Android updates](../docs/android/)

### Known limits

Anki import supports only a subset of legacy formats, templates and media. Speech batches can partially succeed. Drafts on different devices do not merge automatically. Account exports are assembled in memory and do not give a consistent snapshot across SQL and media. PostgreSQL restore publishes SQL and files in separate steps.

The preview covers self-hosting only. Hosted service, payments, app stores, iOS and desktop releases, macOS/Windows server packages, S3/Redis/HA, specific identity providers and physical audio behavior are outside its scope.

## 1.0.0-rc.1 (2026-11-28)

The [first public server RC](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1) includes the two Linux archives, SBOM, checksums and provenance. The container index is pinned on the [download page](../download/).

## Source history

- [Project commits](https://github.com/getio0909/memoswish/commits/main/) cover the server, app and user docs.
- [Website commits](https://github.com/getio0909/memoswish-website/commits/main/) cover this site and its translations.
