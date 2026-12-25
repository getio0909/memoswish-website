---
title: "Install the server"
description: "Run a prebuilt memoswishd or build it from source, and set a persistent data directory."
---

## Run the prebuilt server

Choose the archive for your architecture from [Server Releases](https://github.com/getio0909/memoswish-server/releases/latest) and verify it using the matching release files. From the directory containing the verified archive, set `ARCHIVE` to its filename and extract it into a new installation directory. The files sit at the root of the tarball. See [Download](../../download/) for support tiers and the previous RC.

~~~sh title="Terminal"
mkdir server &&
  tar -xzf "${ARCHIVE:?Set ARCHIVE to the verified server archive filename}" -C server &&
  cd server &&
  ./memoswishd --data-dir ./data serve
~~~

Leave the daemon running and check it from a second terminal. Once initialization finishes, you should see server information in JSON and `ok` for readiness. The demo API listens on loopback, and single-user mode gives callers local owner access. If you need accounts, start a separate installation with [loopback bootstrap and HTTPS](../https/).

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/readyz
~~~

Keep the working directory stable. `./data` holds `learntok.db`, the original keys and local media. For systemd, use absolute paths and give the service account read/write access. The archive includes the daemon, README, license and notices. Use the deployment and recovery tools that match the installed server. For 1.4.0, `memoswish-deployment-helpers.tar.gz` on the same release has the `memoswish-self-host@.service` unit and TOML templates under `deploy/single-instance/`, and the [recovery scripts](../backup/) under `scripts/`.

## Build from source

Install stable Rust with Cargo, a C/C++ compiler and CMake. Run the build from the root of the [full repository](https://github.com/getio0909/memoswish).

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
cargo build --locked --release --manifest-path server/Cargo.toml -p memoswishd
./server/target/release/memoswishd --data-dir ./data serve
~~~

The [server mirror](https://github.com/getio0909/memoswish-server) uses the same paths. If you clone it, run the build and start commands from the `memoswish-server` root.

## Before many people use it

1. Limit the storage of each account with `tenant_asset_quota_bytes` and `tenant_import_quota_bytes`, for example 268435456 (256 MiB) and 134217728 (128 MiB). Without limits, one account can fill the disk, and the server says so in its log when sign-up is open.
2. Configure `[smtp]` and set `password_profile = "enabled"`, so people who forget their password can get back in.
3. Take regular [backups](../backup/) and keep them on another machine.
4. Collect the metrics and set alerts for disk space, server errors and unfinished work.
5. Name the people who handle community reports in `[community].operator_user_ids`.
