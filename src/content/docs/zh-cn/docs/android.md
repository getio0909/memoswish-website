---
title: "安装 Android 客户端"
description: "验证并安装 Android 签名 APK，或从源码构建客户端。"
---

## 签名 APK 下载状态

请到[客户端 Releases](https://github.com/getio0909/memoswish-app/releases/latest) 查看社区签名 APK（`com.memoswish.app`）。忆刷采用 Apache-2.0 开源许可，也可以按下文从源码构建客户端。

## 验证签名 APK

将 1.0.0 发行页上的 APK、`SHA256SUMS` 和 Sigstore 签名包存入新目录，与服务端下载目录分开。在该目录中打开终端，将 `APK` 和 `BUNDLE` 设为已公布的文件名，将 `APP_COMMIT` 设为**客户端仓库** v1.0.0 对应的 40 位提交。使用已登录的 GitHub CLI，验证清单和 APK 是否来自客户端的发布工作流。

~~~sh title="Terminal"
repo=getio0909/memoswish-app
ref=refs/tags/v1.0.0
apk=${APK:?Set APK to the published APK filename}
bundle=${BUNDLE:?Set BUNDLE to the published Sigstore bundle filename}
verify_app() {
  gh attestation verify "$1" --bundle "$bundle" --repo "$repo" \
    --cert-identity "https://github.com/$repo/.github/workflows/release.yml@$ref" \
    --source-ref "$ref" --source-digest "${APP_COMMIT:?Set APP_COMMIT to the published app commit}"
}
verify_app SHA256SUMS && sha256sum -c SHA256SUMS && verify_app "$apk"
~~~

将 Android SDK Build Tools 加入 PATH，在允许安装前检查签名与包信息。

~~~sh title="Terminal"
apksigner verify --verbose --print-certs "$apk"
aapt2 dump badging "$apk"
~~~

确认只有一个签名者，APK 签名方案 v2 或以上验证通过，签名证书 SHA-256 为 `02d225adfd0e613904aa73a0838c281b535e87e288c7aa31575fc76a6c5a331b`。检查包名 `com.memoswish.app`、`versionName='1.0.0'` 和 `versionCode='4'`，确认原生 ABI 与设备匹配，且没有 `application-debuggable` 标记。全部通过后，授权 USB 设备，再侧载该文件。

~~~sh title="Terminal"
adb install -r "$apk"
~~~

覆盖升级要求包名相同、签名者一致且 versionCode 递增。本地调试签名的 APK 无法用正式发布签名直接覆盖。旧 `dev.learntok` 系列可与 `com.memoswish.app` 并排安装。请先在旧客户端同步待提交的反馈，确认服务端已收到，再让新客户端连接原服务端。会话、缓存、背景及待同步队列都保留在原应用沙箱内。

## 准备工具链

安装 Flutter、Android SDK 和平台工具。运行 `flutter doctor` 检查环境，在设备上开启 USB 调试并授权当前电脑，然后通过 `adb devices` 确认连接。

## 构建并安装

在[完整仓库](https://github.com/getio0909/memoswish)的 `apps/mobile` 目录中构建 Android 调试 APK（`com.memoswish.app`）。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish/apps/mobile
flutter pub get
flutter build apk --debug --flavor community
adb install -r build/app/outputs/flutter-apk/app-community-debug.apk
~~~

如果克隆的是[客户端镜像仓库](https://github.com/getio0909/memoswish-app)，请在 `memoswish-app` 根目录运行 Flutter 和 `adb` 命令。

## 打开客户端

社区签名版默认打开公共实例。你可以先以访客身份浏览，开放注册时也可以通过网页或客户端开户。如果自行部署，请选择自托管连接，并按[连接服务端](../connect/)中的说明输入地址。

[刷卡学习指南](../study/)介绍了界面语言、卡片字号、发音和可选的 AI 助手。开发时，可以在客户端目录运行 `flutter run --flavor community`，直接在已连接的 Android 设备上启动应用。
