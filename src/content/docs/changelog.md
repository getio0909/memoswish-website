---
title: "Changelog"
description: "Community and Study updates, protocol changes, and public release notes."
---

## Development update

The development app can open the public community by default. Guests can browse, search by command or topic and try sample cards. Accounts can join decks, keep Study focused on their own material or authorize their own MCP clients. Deck previews show what you’ll learn and where the material came from. You can report a card in a published version, review individual card changes before updating a copy, and see a warning before joining if your own decks already cover the material. See [Community](../community/).

Study responds to light flicks and scrolls long answers before moving on. It remembers the face and reading position of loaded cards and can start with a cached card. The [Study guide](../docs/study/) covers the action rail, interface language and text scaling.

The [privacy guide](../docs/privacy/) explains how operator-configured AI uses spending limits and learner consent.

### HTTP JSON protocol

| Version | Change |
| --- | --- |
| `2.29.0` | Adds card-level update previews, update confirmation tokens and an overlap check before joining a deck. |
| `2.28.0` | Reports can identify a specific card in a published deck version. Publishers can retrieve open reports with the original card snapshot. |
| `2.27.0` | Community concept search returns match evidence and accepts rate-limited guest queries. Publishers can select which card tags to include. |
| `2.26.0` | Look up and update workspace copies in place. DeckPack can carry attribution by version. |
| `2.25.0` | Copy attribution can include a source URL. |
| `2.24.0` | DeckPack and portable packs can retain the community version and attribution at deck level, including for empty decks. |
| `2.23.0` | Adds public community snapshots, versioned sharing, guest and mixed feeds, and an account feed preference. Durable speech receipts can report when workspace media storage is over quota. |

### Roadmap

Bring-your-own on-device AI and pronunciation practice are roadmap items.

## 1.0.0 preview · qualification pending

The staged versions are server `1.0.0`, app `1.0.0+2` (Android `versionName 1.0.0`, `versionCode 2`) and HTTP JSON protocol `2.23.0`. Memoswish is developed continuously as one Apache-2.0 open-source product, and the app connects to a self-hosted server. The public download is still the server RC. The signed Android APK (`com.memoswish.app`) is not yet available for public download.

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
