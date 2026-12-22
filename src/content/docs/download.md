---
title: "Download"
description: "Find the signed Android APK and self-hosted server releases, and verify your downloads."
---

## Android

Find the 1.1.0 signed community APK `memoswish-1.1.0-community.apk` (`com.memoswish.app`), `SHA256SUMS` and the provenance bundle `memoswish-1.1.0.sigstore.json` on [App Releases](https://github.com/getio0909/memoswish-app/releases/latest).

The community Android app opens the public instance by default. When registration is open, [sign up](https://www.nextarete.com/memoswish/signup) on the web or in the app. You can also [host your own server](../docs/install-server/) and connect the app to it.

### Verify the APK

Save the APK and its `SHA256SUMS` manifest from the same App release in a new directory. In that directory, use GitHub CLI with attestation support to verify the manifest and check the downloaded files.

~~~sh title="Terminal"
gh attestation verify SHA256SUMS --repo getio0909/memoswish-app &&
  sha256sum -c SHA256SUMS
~~~

The signer certificate SHA-256 must be `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b`. The [Android guide](../docs/android/) has the signing and package checks, installation steps and source build instructions.

## Self-hosted server

Find the 1.1.0 Linux tarballs `memoswishd-1.1.0-x86_64-unknown-linux-gnu.tar.gz` and `memoswishd-1.1.0-aarch64-unknown-linux-gnu.tar.gz` on [Server Releases](https://github.com/getio0909/memoswish-server/releases/latest), along with matching deployment and recovery tools, checksums, CycloneDX SBOMs and provenance. Use the release’s own inventory to verify the matching files. Keep the app and server in separate download directories, since both use a manifest named `SHA256SUMS`.

<div class="doc-table" tabindex="0" role="region" aria-label="1.1.0 support tiers">

| Artifact | 1.1.0 support scope |
| --- | --- |
| Linux x86_64 tarball | Tier 1 for a single instance with SQLite or PostgreSQL and local assets. |
| Linux aarch64 tarball | Tier 2, best effort. |
| GHCR `linux/amd64` and `linux/arm64` images | Tier 2, best effort. See the [Compose guide](../docs/compose/). |
| Signed community Android APK | Tier 1. |

</div>

Deployment and recovery materials follow the support tier of their server artifact. See the [1.1.0 release notes](../changelog/) for upgrade information.

### Verify the server download

Start in an empty directory. The release assets can be downloaded anonymously. The example fetches the x86_64 archive and the deployment helpers; substitute the aarch64 filename if needed.

~~~sh title="Terminal"
mkdir server-1.1.0 && cd server-1.1.0
version=1.1.0
base=https://github.com/getio0909/memoswish-server/releases/download/v$version
for file in SHA256SUMS provenance.sigstore.json "memoswishd-$version-x86_64-unknown-linux-gnu.tar.gz" \
  memoswish-deployment-helpers.tar.gz; do
  curl -q -fLsS --retry 2 -O "$base/$file" || exit 1
done
~~~

In the same shell, use a recent GitHub CLI with attestation support and sign in with `gh auth login`. The bundle authenticates the manifest against the release workflow, tag and commit of the public server repository. `--ignore-missing` skips manifest entries you did not download. Continue only if verification succeeds and every downloaded file reads `OK`.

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

Continue with [Install the server](../docs/install-server/) or the [loopback quick start](../docs/quick-start/).

### Verify the container image by digest

Use the same `verify` function as above. Authenticate your container client to `ghcr.io` with package read access, separately from the GitHub CLI login. The digest identifies the 1.1.0 multi-platform index.

~~~sh title="Terminal"
image=ghcr.io/getio0909/memoswish-server@sha256:7132e0d9a23b67848bc6682652361da1a46014f58490f44cf6bf6b566d69a2dc
verify "oci://$image" --bundle-from-oci && docker pull "$image"
~~~

## Previous server release candidate

The previous [v1.0.0-rc.1 server release](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1) includes the Linux archives, [CycloneDX SBOM](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.cdx.json), [checksum manifest](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/SHA256SUMS) and [Sigstore bundle](https://github.com/getio0909/memoswish-server/releases/download/v1.0.0-rc.1/memoswishd-1.0.0-rc.1.sigstore.json).

### Verify the previous Linux RC

Start in an empty directory. The release assets can be downloaded anonymously. Fetch both archives and the CycloneDX SBOM so you can check every entry in the RC checksum manifest.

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

Use these steps only to check an existing RC installation before [upgrading](../docs/upgrading/).

### Verify the previous RC container image by digest

Use the same `verify` function as above. GitHub CLI expects registry credentials for OCI verification, so authenticate your container client to `ghcr.io` with package read access, separately from the GitHub CLI login. The digest identifies the RC multi-platform index.

~~~sh title="Terminal"
image=ghcr.io/getio0909/memoswish-server@sha256:d4f082f6feb2e341dafbc9f3622066d0eafe7bf2a94b61ffa363583ca53e53f7
verify "oci://$image" --bundle-from-oci && docker pull "$image"
~~~

See the [Compose guide](../docs/compose/) for the Tier 2 deployment recipe. For another server release, use its published inventory, workflow identity, tag, source commit, attestation bundle and OCI digests.
