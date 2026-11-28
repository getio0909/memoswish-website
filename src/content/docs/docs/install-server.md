---
title: "Install the server"
description: "Run a prebuilt memoswishd or build it from source, and set a persistent data directory."
---

## Run a prebuilt binary

Download and verify the Linux tarball for your architecture from the [download page](../../download/). After extracting it, run the following command from the directory containing `memoswishd`.

~~~sh title="Terminal"
./memoswishd --data-dir ./data serve
~~~

## Build from source

Install stable Rust with Cargo, a C/C++ compiler and CMake. Run the build from the root of the [full repository](https://github.com/getio0909/memoswish).

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

The [server mirror](https://github.com/getio0909/memoswish-server) uses the same paths. If you clone it, run the build and start commands from the `memoswish-server` root.

## Verify and keep the data

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
~~~

The relative data path is resolved from the working directory. For a service, use an absolute path owned by the service account. Preserve the entire directory across restarts. The default installation keeps `learntok.db` and local assets there.

For systemd, see the [single-instance templates](https://github.com/getio0909/memoswish/tree/main/deploy/single-instance). Use the matching local or authenticated configuration and check the service account's read/write permissions before enabling startup.
