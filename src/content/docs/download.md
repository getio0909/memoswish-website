---
title: "Download"
description: "Get the public server RC, then verify its files and container image."
---

Memoswish is one Apache-2.0 open-source product under continuous public development, maintained on a best-effort basis by a single maintainer for the latest `1.x` release once 1.0.0 qualifies. The public download is [Memoswish Server v1.0.0-rc.1](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1). [1.0.0 is a staged preview](../changelog/) pending qualification. Final `1.0.0` binaries and the signed Android APK will be published only through GitHub Releases and GHCR after qualification and promotion (no Google Play, F-Droid, App Store, or other app-store distribution). There is no public Android APK yet.

<div class="doc-table" tabindex="0" role="region" aria-label="Download options and support tiers">

| Artifact | Availability and intended 1.0.0 support |
| --- | --- |
| [Linux x86_64 tarball](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz) | Server RC available. Tier 1, qualification pending. The documented minimum for x86_64 is glibc 2.36 (Debian 12 Bookworm). |
| [Linux aarch64 tarball](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1-aarch64-unknown-linux-gnu.tar.gz) | Server RC available. Tier 2, best effort, outside E4 qualification. |
| GHCR `linux/amd64` and `linux/arm64` | Both RC images are Tier 2, best effort, outside E4 qualification. |
| [Signed Android APK (`com.memoswish.app`)](../docs/android/) | Tier 1, qualification pending. For now, build the app from source. |

</div>

Matching deployment and recovery materials follow the tier of their server artifact.

The RC also includes the [CycloneDX SBOM](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.cdx.json), the [checksum manifest](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/SHA256SUMS) and the [Sigstore bundle](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.sigstore.json).

## Verify the Linux download

Start in an empty directory. The release assets can be downloaded anonymously. Fetch both archives and the CycloneDX SBOM so you can check every entry in the server checksum manifest. Keep any future app downloads in a separate directory, because both repositories use the filename `SHA256SUMS`.

~~~sh title="Terminal"
mkdir server-rc && cd server-rc
version=1.0.0-rc.1
base=https://github.com/getio0909/memoswish-server/releases/download/v$version
for file in SHA256SUMS "memoswishd-$version.sigstore.json" "memoswishd-$version.cdx.json" \
  "memoswishd-$version-x86_64-unknown-linux-gnu.tar.gz" "memoswishd-$version-aarch64-unknown-linux-gnu.tar.gz"; do
  curl -q -fLsS --retry 2 -O "$base/$file" || exit 1
done
~~~

In the same shell, use a recent GitHub CLI with attestation support. Sign in with `gh auth login` for GitHub API access. The bundle authenticates the manifest against the release workflow, tag and immutable commit of the public server repository. Continue only if verification succeeds and every checksum reads `OK`. The final command also verifies the x86_64 archive directly; substitute the aarch64 filename if needed.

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

Continue with [Install the server](../docs/install-server/) or the [loopback quick start](../docs/quick-start/).

## Verify the container image by digest

Use the same `verify` function as above. GitHub CLI expects registry credentials for OCI verification, so authenticate your container client to `ghcr.io` with package read access, separately from the GitHub CLI login. The digest identifies the RC multi-platform index.

~~~sh title="Terminal"
image=ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7
verify "oci://$image" --bundle-from-oci && docker pull "$image"
~~~

See the [Compose guide](../docs/compose/) for the Tier 2 deployment recipe. After 1.0.0 promotion, use a fresh directory and the final server inventory. Before reusing `verify`, set `version=1.0.0`, `ref=refs/tags/v1.0.0` and `commit` to the published **server** commit. Check the final manifest with its own bundle, run `sha256sum -c SHA256SUMS` over every listed file, and verify the selected artifact directly where attested. Use the final OCI index digest and check the listed child digest for your platform.

## Android and source builds

The planned single signed Android APK (`com.memoswish.app`) will be distributed only through [App Releases](https://github.com/getio0909/memoswish-app/releases) (no Google Play, F-Droid, or other app stores). After promotion, check its provenance, package identity and signer certificate SHA-256 `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b` before sideloading. See [Android installation and verification](../docs/android/) for the commands and the current debug build option. The [full source](https://github.com/getio0909/memoswish) also supports [building the server](../docs/install-server/#build-from-source) and [running a Linux development client](../docs/quick-start/#open-the-feed).
