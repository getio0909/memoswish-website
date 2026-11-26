---
title: "Install on Android"
description: "Build the community debug APK and install it on a development device."
---

## Prepare the toolchain

Use Flutter, the Android SDK and its platform tools. Check `flutter doctor`, enable USB debugging on the device and authorize the computer. Use `adb devices` to confirm the connection. The app repository includes Android, iOS, Linux, macOS and Windows runners.

## Build and install

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-app.git
cd memoswish-app
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

This installs your own debug build. Release builds need a configured signing key. There is no tagged APK release yet. [Download and release links](../../download/).

## Open the app

Select the self-hosted connection and enter the address from [Connect to your server](../connect/). For development with the attached Android device, you can also use `flutter run --flavor community` from the app repository.
