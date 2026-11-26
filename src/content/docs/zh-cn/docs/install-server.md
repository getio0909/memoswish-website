---
title: "安装服务端"
description: "编译 memoswishd，为数据库、媒体和安装密钥指定持久目录。"
---

## 编译并启动

准备稳定版 Rust、C/C++ 编译器和 CMake。Cargo 包和生成的可执行文件都叫 `memoswishd`。在存放源码的目录中运行：

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-server.git
cd memoswish-server
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

## 验证并保留数据

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
~~~

相对数据路径以启动进程时的工作目录为准。作为服务运行时，应指定服务账户拥有的绝对路径，重启时继续使用整个目录。默认数据库 `learntok.db` 和本地媒体都保存在这里。

如需使用 systemd，可参考[单实例服务模板](https://github.com/getio0909/memoswish-server/tree/main/deploy/single-instance)。选择本机或认证配置，启用开机启动前核对服务账户的读写权限。
