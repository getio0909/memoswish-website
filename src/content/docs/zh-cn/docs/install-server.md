---
title: "安装服务端"
description: "使用预编译的 memoswishd 或从源码构建，并设置持久数据目录。"
---

## 使用预编译文件

从[下载页](../../download/)下载并验证对应架构的 Linux 压缩包。解压后，在包含 `memoswishd` 的目录中运行以下命令。

~~~sh title="Terminal"
./memoswishd --data-dir ./data serve
~~~

## 从源码构建

准备带 Cargo 的稳定版 Rust、C/C++ 编译器和 CMake。在[完整仓库](https://github.com/getio0909/memoswish)根目录构建。

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

[服务端镜像仓库](https://github.com/getio0909/memoswish-server)使用相同的路径。如果克隆的是镜像仓库，请在 `memoswish-server` 根目录执行构建和启动命令。

## 验证并保留数据

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
~~~

相对数据路径以启动进程时的工作目录为准。作为服务运行时，应指定服务账户拥有的绝对路径，重启时继续使用整个目录。默认数据库 `learntok.db` 和本地媒体都保存在这里。

如需使用 systemd，可参考[单实例服务模板](https://github.com/getio0909/memoswish/tree/main/deploy/single-instance)。选择本机或认证配置，启用开机启动前核对服务账户的读写权限。
