---
title: "安装服务端"
description: "使用预编译的 memoswishd 或从源码构建，并设置持久数据目录。"
---

## 运行公开的服务端 RC

先按[下载页](../../download/)验证 RC。在存放文件的 `server-rc` 目录中，将压缩包解压到新的安装目录。包内文件直接位于顶层。示例使用 x86_64 压缩包（Tier 1，资格待验）；aarch64 请改用对应压缩包（Tier 2，尽力支持，不在 E4 资格验证范围内）。

~~~sh title="Terminal"
mkdir server && tar -xzf memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz -C server
cd server
./memoswishd --data-dir ./data serve
~~~

保持服务端运行，另开终端执行检查。初始化完成后，第一个请求返回 JSON，第二个返回 `ok`。演示用 API 只监听回环地址，单用户模式会向调用者授予本机所有者权限。如需创建账户，请按[本机注册与 HTTPS](../https/)新建独立安装。

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/readyz
~~~

保持工作目录固定。`./data` 保存 `learntok.db`、原密钥和本地媒体。使用 systemd 时请指定绝对路径，并确保服务账户可读写。压缩包内含服务端、README、许可证及第三方声明。[RC 配套源码](https://github.com/getio0909/memoswish-server/tree/72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c/deploy/single-instance)提供用户级服务模板 `memoswish-self-host@.service` 以及本机、注册和公网部署用的 TOML。[恢复脚本](../backup/)也来自该标签的源码。

## 从源码构建

准备带 Cargo 的稳定版 Rust、C/C++ 编译器和 CMake。在[完整仓库](https://github.com/getio0909/memoswish)根目录构建。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

[服务端镜像仓库](https://github.com/getio0909/memoswish-server)使用相同的路径。如果克隆的是镜像仓库，请在 `memoswish-server` 根目录执行构建和启动命令。
