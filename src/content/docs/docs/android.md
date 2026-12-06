---
title: "Install on Android"
description: "Build the Android app from source today, and verify the signed APK once it is public."
---

## Signed APK availability

Memoswish ships as one Apache-2.0 open-source Android app (`com.memoswish.app`) with no commercial edition or hosted commercial flavor. The signed APK is Tier 1, pending qualification, and will be distributed only through GitHub Releases (no Google Play, F-Droid, or other app stores). There is no public APK yet. For now, use the development build below with your own self-hosted server.

## Verify the signed APK after promotion

Once the APK is listed in [App Releases](https://github.com/getio0909/memoswish-app/releases), save it together with its `SHA256SUMS` file and Sigstore bundle in a new `app-1.0.0` directory, separate from the server downloads. Open a shell there. Use the published inventory to confirm the filenames, and set `APP_COMMIT` to the **app repository's** immutable 40-character v1.0.0 commit. With an authenticated GitHub CLI, require both the manifest and the APK to verify against the app workflow.

~~~sh title="Terminal"
repo=getio0909/memoswish-app
ref=refs/tags/v1.0.0
apk=memoswish-1.0.0-community.apk
bundle=memoswish-1.0.0.sigstore.json
verify_app() {
  gh attestation verify "$1" --bundle "$bundle" --repo "$repo" \
    --cert-identity "https://github.com/$repo/.github/workflows/release.yml@$ref" \
    --source-ref "$ref" --source-digest "${APP_COMMIT:?Set APP_COMMIT to the published app commit}"
}
verify_app SHA256SUMS && sha256sum -c SHA256SUMS && verify_app "$apk"
~~~

If Android SDK Build Tools are on your path, inspect the signed file before you allow installation.

~~~sh title="Terminal"
apksigner verify --verbose --print-certs "$apk"
aapt2 dump badging "$apk"
~~~

Require one signer, a verified APK signature scheme v2 or newer, and the signer certificate SHA-256 `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b`. In the badging output, check for `com.memoswish.app`, `versionName='1.0.0'`, `versionCode='2'`, a native ABI that matches the device, and no `application-debuggable` flag. After all checks pass, authorize the USB device and sideload the verified file.

~~~sh title="Terminal"
adb install -r memoswish-1.0.0-community.apk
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

Select the self-hosted connection and enter the address from [Connect to your server](../connect/). During development, you can start the app on an attached Android device by running `flutter run --flavor community` from the same app directory.
