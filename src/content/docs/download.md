---
title: "Download"
description: "There is no tagged release of the server or app yet. Build from source to run Memoswish today."
---

## Release channels

[Server releases](https://github.com/getio0909/memoswish-server/releases) · [App releases](https://github.com/getio0909/memoswish-app/releases)

## Build the server

Install stable Rust, a C/C++ toolchain and CMake. Start the server on loopback:

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-server.git
cd memoswish-server
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

## Build the Android app

With Flutter, the Android SDK and an authorized USB debugging device:

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-app.git
cd memoswish-app
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

See [Connect to your server](../docs/connect/) for the device URL, or [Quick start](../docs/quick-start/) for a Linux desktop session.
