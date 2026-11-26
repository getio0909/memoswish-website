---
title: "快速开始"
description: "在 Linux 桌面上启动服务端，用演示卡组完成第一次复习。"
---

## 启动服务端

准备稳定版 Rust、C/C++ 工具链、CMake、Git 和 GNU Make。在终端执行下列命令，保持该窗口运行。默认配置会创建 SQLite 数据库；首次启动时如果没有卡组，就写入演示内容。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-server.git
cd memoswish-server
make run-server
~~~

另开一个终端，确认 API 返回 JSON。

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
~~~

## 打开信息流

安装 Flutter 和 Linux 桌面构建工具后，在图形会话中运行客户端。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-app.git
cd memoswish-app
flutter pub get
flutter run -d linux
~~~

选择自托管连接，输入 `http://127.0.0.1:8787`。打开卡组，上滑切换卡片，轻点翻面。手机用户请参阅 [Android 构建](../android/)和[连接指南](../connect/)。

:::note
单用户模式会将未经认证的调用者视为本机所有者。请保留回环监听。向其他人开放前，先完成 [HTTPS 配置](../https/)。
:::
