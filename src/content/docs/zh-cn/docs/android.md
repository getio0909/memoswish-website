---
title: "安装 Android 客户端"
description: "构建社区版调试 APK，并将它安装到用于测试的 Android 设备。"
---

## 准备工具链

安装 Flutter、Android SDK 和平台工具。运行 `flutter doctor` 检查环境，在设备上开启 USB 调试并授权当前电脑，然后通过 `adb devices` 确认连接。

## 构建并安装

在[完整仓库](https://github.com/getio0909/memoswish)的 `apps/mobile` 目录中构建社区版调试 APK。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish/apps/mobile
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

如果克隆的是[客户端镜像仓库](https://github.com/getio0909/memoswish-app)，请在 `memoswish-app` 根目录运行 Flutter 和 `adb` 命令。客户端安装包仍待签名，目前请在本地构建调试 APK。

## 打开客户端

选择自托管连接，输入[连接服务端](../connect/)中对应的地址。开发时也可以在同一客户端目录运行 `flutter run --flavor community`，直接在已连接的 Android 设备上启动应用。
