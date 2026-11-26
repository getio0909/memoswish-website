---
title: "下载"
description: "服务端和客户端目前均无带标签的发行版。现在可以从源码构建并运行忆刷。"
---

## 发行入口

[服务端发行页](https://github.com/getio0909/memoswish-server/releases) · [客户端发行页](https://github.com/getio0909/memoswish-app/releases)

## 构建服务端

准备稳定版 Rust、C/C++ 工具链和 CMake，然后在回环地址启动服务：

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-server.git
cd memoswish-server
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

## 构建 Android 客户端

安装 Flutter、Android SDK，并连接已授权的 USB 调试设备：

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-app.git
cd memoswish-app
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

设备上应填写的地址见[连接服务端](../docs/connect/)。如要在 Linux 桌面体验，请参阅[快速开始](../docs/quick-start/)。
