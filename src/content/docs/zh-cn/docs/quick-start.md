---
title: "快速开始"
description: "在 Linux 桌面上启动服务端，并用演示卡组完成第一次复习。"
---

## 启动此前的服务端候选版

先按 [v1.0.0-rc.1 的下载与验证步骤](../../download/#此前的服务端候选版)取得并校验文件。在 `server-rc` 目录中执行下列命令，示例适用于 Linux x86_64。使用 Linux aarch64 时，请换成已校验的 aarch64 文件名。安装最新版请参见[安装服务端](../install-server/)。

~~~sh title="Terminal"
mkdir server && tar -xzf memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz -C server
cd server
./memoswishd --data-dir ./data serve
~~~

首次启动时，空的 `./data` 目录会写入 SQLite 数据库和演示卡组。保持服务端运行，另开一个终端，确认两条命令依次返回 JSON 和 `ok`。

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/readyz
~~~

容器安装请见 [Compose](../compose/)。如需从 Rust 源码构建，或配置 systemd 服务，请参阅[安装服务端](../install-server/)。

## 打开信息流

先安装 Flutter、Linux 桌面构建工具和 libsecret 开发头文件。然后在图形会话中打开终端，进入准备存放客户端源码的目录。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish/apps/mobile
flutter pub get
flutter run -d linux
~~~

选择自托管连接，输入 `http://127.0.0.1:8787`。打开卡组后，上滑切换卡片，轻点翻面。手机用户请参阅 [Android 构建](../android/)和[连接指南](../connect/)。

:::note
单用户模式会将未经认证的调用者视为本机所有者。请保留回环监听。向其他人开放前，请先完成 [HTTPS 配置](../https/)。
:::
