---
title: "Install the server"
description: "Run a prebuilt memoswishd or build it from source, and set a persistent data directory."
---

## Run the public server RC

Follow [Download](../../download/) to verify the RC. From the resulting `server-rc` directory, extract the verified archive into a new installation directory. The files sit at the root of the tarball. This example uses the x86_64 archive (Tier 1, qualification pending). On aarch64, use the aarch64 archive (Tier 2, best effort, outside E4 qualification).

~~~sh title="Terminal"
mkdir server && tar -xzf memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz -C server
cd server
./memoswishd --data-dir ./data serve
~~~

Leave the daemon running and check it from a second terminal. Once initialization finishes, you should see server information in JSON and `ok` for readiness. The demo API listens on loopback, and single-user mode gives callers local owner access. If you need accounts, start a separate installation with [loopback bootstrap and HTTPS](../https/).

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/readyz
~~~

Keep the working directory stable. `./data` holds `learntok.db`, the original keys and local media. For systemd, use absolute paths and give the service account read/write access. The archive includes the daemon, README, license and notices. The matching [RC source directory](https://github.com/getio0909/memoswish-server/tree/72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c/deploy/single-instance) supplies the `memoswish-self-host@.service` user unit and the local, bootstrap and public TOML templates. The [recovery scripts](../backup/) also come from the tagged source.

## Build from source

Install stable Rust with Cargo, a C/C++ compiler and CMake. Run the build from the root of the [full repository](https://github.com/getio0909/memoswish).

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

The [server mirror](https://github.com/getio0909/memoswish-server) uses the same paths. If you clone it, run the build and start commands from the `memoswish-server` root.
