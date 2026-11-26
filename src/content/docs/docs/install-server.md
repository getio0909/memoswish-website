---
title: "Install the server"
description: "Build memoswishd and give the installation a persistent data directory."
---

## Build and run

Use a current stable Rust toolchain with a C/C++ compiler and CMake. The Cargo package and executable are both named `memoswishd`. From a directory where you keep source checkouts, run:

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish-server.git
cd memoswish-server
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

## Verify and keep the data

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
~~~

The relative data path is resolved from the working directory. For a service, use an absolute path owned by the service account. Preserve the entire directory across restarts. The default installation keeps `learntok.db` and local assets there.

For systemd, see the [single-instance templates](https://github.com/getio0909/memoswish-server/tree/main/deploy/single-instance). Use the matching local or authenticated configuration and check the service account's read/write permissions before enabling startup.
