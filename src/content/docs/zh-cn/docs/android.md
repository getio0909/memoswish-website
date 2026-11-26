---
title: "安装 Android 客户端"
description: "构建社区版调试 APK，并将它安装到用于测试的 Android 设备。"
---

## 准备工具链

安装 Flutter、Android SDK 和平台工具。运行 `flutter doctor` 检查环境，在设备上开启 USB 调试并授权当前电脑，通过 `adb devices` 确认连接。客户端仓库包含 Android、iOS、Linux、macOS 和 Windows 平台工程。

## 构建并安装

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-app.git
cd memoswish-app
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

这会安装本机生成的调试包。发布构建需要配置签名密钥。目前尚无带标签的 APK 发行版。[下载与发行入口](../../download/)。

## 打开客户端

选择自托管连接，输入[连接服务端](../connect/)中对应的地址。连接 Android 开发设备时，也可以在客户端仓库运行 `flutter run --flavor community`。
