---
title: "Install on Android"
description: "Build the community debug APK and install it on a development device."
---

## Prepare the toolchain

You need Flutter, the Android SDK and its platform tools. Check your setup with `flutter doctor`, enable USB debugging on the device and authorize the computer. Use `adb devices` to confirm the connection.

## Build and install

Build the community debug APK from `apps/mobile` in the [full repository](https://github.com/getio0909/memoswish).

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish/apps/mobile
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

If you clone the [app mirror](https://github.com/getio0909/memoswish-app), run the Flutter and `adb` commands from the `memoswish-app` root. App packages are still awaiting signing, so build the debug APK locally.

## Open the app

Select the self-hosted connection and enter the address from [Connect to your server](../connect/). To start the app on an attached Android device during development, run `flutter run --flavor community` from the same app directory.
