---
title: "安装服务端"
description: "使用预编译的 memoswishd 或从源码构建，并设置持久的数据目录。"
---

## 运行预编译的服务端

在[服务端 Releases](https://github.com/getio0909/memoswish-server/releases/latest) 选择适合自己架构的压缩包，并用同一发行版的配套文件验证。在存放已验证文件的目录中，将 `ARCHIVE` 设为压缩包的文件名，再解压到新安装目录。包内文件直接位于顶层。支持分级和此前的服务端候选版见[下载页](../../download/)。

~~~sh title="Terminal"
mkdir server &&
  tar -xzf "${ARCHIVE:?Set ARCHIVE to the verified server archive filename}" -C server &&
  cd server &&
  ./memoswishd --data-dir ./data serve
~~~

让服务端保持运行，另开一个终端执行检查。初始化完成后，第一个请求会返回 JSON，第二个返回 `ok`。演示用 API 只监听回环地址，单用户模式会向调用者授予本机所有者权限。如需创建账户，请按[本机注册与 HTTPS](../https/)新建一个独立安装。

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/readyz
~~~

请保持工作目录固定。`./data` 中保存着 `learntok.db`、原密钥和本地媒体。使用 systemd 时，请指定绝对路径，并确保服务账户对该目录可读写。压缩包内含服务端、README、许可证及第三方声明。请使用与所装版本配套的部署和恢复工具。如果你使用的是此前的服务端候选版，可以在[配套源码](https://github.com/getio0909/memoswish-server/tree/72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c/deploy/single-instance)中找到 `memoswish-self-host@.service` 服务单元文件和 TOML 模板。[RC 恢复脚本](../backup/)也来自这份源码。

## 从源码构建

请准备带 Cargo 的稳定版 Rust、C/C++ 编译器和 CMake，然后在[完整仓库](https://github.com/getio0909/memoswish)的根目录下构建。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

[服务端镜像仓库](https://github.com/getio0909/memoswish-server)使用相同的路径。如果克隆的是镜像仓库，请在 `memoswish-server` 的根目录下执行构建和启动命令。
