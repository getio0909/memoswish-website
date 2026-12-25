---
title: "Install on Android"
description: "Verify and install the signed Android APK, or build the app from source."
---

## Signed APK availability

Check [App Releases](https://github.com/getio0909/memoswish-app/releases/latest) for the signed community APK (`com.memoswish.app`). You can also build the app from source using the steps below.

## Verify the signed APK

Download `memoswish-1.4.0-community.apk`, `SHA256SUMS` and `memoswish-1.4.0.sigstore.json` from the [v1.4.0 App release](https://github.com/getio0909/memoswish-app/releases/tag/v1.4.0) into a new directory, separate from server downloads. Open a shell there. Use an authenticated GitHub CLI to verify the manifest and APK against the app workflow, tag and commit.

~~~sh title="Terminal"
repo=getio0909/memoswish-app
ref=refs/tags/v1.4.0
commit=54bb71ab31ff29a65f8498ab5d19872e03c16d62
apk=memoswish-1.4.0-community.apk
bundle=memoswish-1.4.0.sigstore.json
verify_app() {
  gh attestation verify "$1" --bundle "$bundle" --repo "$repo" \
    --cert-identity "https://github.com/$repo/.github/workflows/release.yml@$ref" \
    --source-ref "$ref" --source-digest "$commit"
}
verify_app SHA256SUMS && sha256sum -c SHA256SUMS && verify_app "$apk"
~~~

If Android SDK Build Tools are on your path, inspect the signed file before you allow installation.

~~~sh title="Terminal"
apksigner verify --verbose --print-certs "$apk"
aapt2 dump badging "$apk"
~~~

The output must show one signer, a verified APK signature scheme v2 or newer, and the signer certificate SHA-256 `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b`. In the badging output, check for `com.memoswish.app`, `versionName='1.4.0'`, `versionCode='12'`, a native ABI that matches the device, and no `application-debuggable` flag. After all checks pass, authorize the USB device and sideload the verified file.

~~~sh title="Terminal"
adb install -r "$apk"
~~~

An in-place update needs the same package ID, the same signer and an increasing versionCode. A locally debug-signed APK cannot be updated in place with the official release signer. Older `dev.learntok` builds can stay installed alongside `com.memoswish.app`. On the old app, sync any pending feedback and confirm it reached the server. Then connect the new app to that server. Sessions, caches, backgrounds and the pending-feedback queue stay in their original sandbox.

## Prepare the toolchain

You need Flutter, the Android SDK and its platform tools. Check your setup with `flutter doctor`, enable USB debugging on the device, and authorize the computer. Use `adb devices` to confirm the connection.

## Build and install

Build the Android debug APK (`com.memoswish.app`) from `apps/mobile` in the [full repository](https://github.com/getio0909/memoswish).

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish/apps/mobile
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

If you clone the [app mirror](https://github.com/getio0909/memoswish-app) instead, run the Flutter and `adb` commands from the `memoswish-app` root.

## Open the app

The signed community app opens the public instance by default. You can browse as a guest. When registration is open, you can sign up on the web or in the app. To use your own instance, choose the self-hosted connection and enter the address from [Connect to your server](../connect/).

The [Study guide](../study/) covers interface language and card text size, pronunciation, and the optional AI assistant. During development, start the app on an attached Android device with `flutter run --flavor community` from the app directory.
