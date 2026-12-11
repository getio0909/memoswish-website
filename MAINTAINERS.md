# Maintainers

## Maintainer

- [`@getio0909`](https://github.com/getio0909) — solo maintainer

Memoswish is maintained as one Apache-2.0 open-source product by a single maintainer (`@getio0909`) on a best-effort basis, with no guaranteed response time and no staffed backup. Support follows the latest `1.x` minor release, with no backport commitment.

## Repository responsibilities

- **[getio0909/memoswish](https://github.com/getio0909/memoswish):** Canonical public repository for published source code, issues, discussions of changes, and product security advisories. Until the single public-upstream cutover (OPEN7), all code changes land through the single writable upstream and are synced out; direct pull requests on `getio0909/memoswish` will open after cutover.
- **[getio0909/memoswish-server](https://github.com/getio0909/memoswish-server):** Read-only mirror synced from `getio0909/memoswish`. Publishes Linux server release tarballs and GHCR container image release documentation. Linux `x86_64` is Tier 1. Linux `aarch64` and GHCR images are Tier 2, best effort.
- **[getio0909/memoswish-app](https://github.com/getio0909/memoswish-app):** Read-only mirror synced from `getio0909/memoswish`. Distributes the Tier 1 signed community Android APK (`com.memoswish.app`) through GitHub Releases.
- **[getio0909/memoswish-website](https://github.com/getio0909/memoswish-website):** Independent repository for the English and Simplified Chinese documentation website. Website issues, pull requests, and website-only security reports stay here.

## Release-note labels

GitHub auto-generated release notes (`.github/release.yml`) group pull requests by the following labels:

| Category | Labels |
| --- | --- |
| Breaking changes | `breaking` |
| Security | `security` |
| Features | `enhancement`, `feature` |
| Fixes | `bug`, `fix` |
| Documentation | `documentation`, `docs` |
| Dependencies | `dependencies` |
| Other | All other merged pull requests |
| Excluded | `ignore-for-release` |
