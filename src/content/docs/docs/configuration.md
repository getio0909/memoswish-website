---
title: "Configuration"
description: "Configure a single instance with TOML and check the effective settings before restarting it."
---

## Start with a local configuration

Save this file beside the server checkout, or pass an absolute path. Fixing the health port keeps the probes predictable.

~~~toml title="memoswishd.toml"
mode = "single_user"
bind = "127.0.0.1:8787"
health_bind = "127.0.0.1:8788"
data_dir = "data"

[tts]
default_engine = "unconfigured"
~~~

From the repository root, run the following commands, using the path to your own configuration. The first command prints the redacted effective settings.

~~~sh title="Terminal"
./server/target/release/memoswishd --config ./memoswishd.toml config
./server/target/release/memoswishd --config ./memoswishd.toml serve
~~~

## Common settings

<div class="doc-table" tabindex="0" role="region" aria-label="Scrollable reference table">

| Key | Built-in default | Use |
| --- | --- | --- |
| `bind` | `"127.0.0.1:8787"` | App and MCP listener |
| `health_bind` | `"127.0.0.1:0"` | Health listener, OS-assigned port |
| `data_dir` | `"data"` | Installation files |
| `mode` | `"single_user"` | Local owner access |
| `registration_open` | `false` | Self-registration |
| `seed_demo` | `false` | Fill an empty deck collection with mixed-language samples; the default was `true` before 1.9.0 |
| `tts.default_engine` | `"unconfigured"` | Speech synthesis |
| `feed.desired_retention` | `0.9` | Target recall probability |

</div>

:::note
For settings that have overrides, a CLI flag wins over the environment, which wins over TOML and then the built-in defaults. Restart the daemon after you change the configuration.
:::

The [example TOML](https://github.com/getio0909/memoswish/blob/main/server/config/memoswishd.example.toml) also covers storage, MCP hosts, identity providers and speech adapters.

## Existing installations

Use the documented `MEMOSWISH_*` names for operator settings. Remove any `LEARNTOK_*` entries from units, environment files and launcher scripts. An old name is rejected even if its value is empty or its replacement is set. Before restarting, inspect the effective configuration with the installed binary.

The default SQLite file is still `learntok.db`. To preserve authentication and stored content, keep `jwt_secret` and the existing data and asset directories. The Bearer challenge uses realm `learntok`. The compatibility header `x-learntok-client-ip` and the metrics `learntok_build_info`, `learntok_http_requests_total` and `learntok_tts_engines_registered` keep their wire names. Existing device storage keys stay stable within the same app sandbox.

See [Upgrading](../upgrading/) before replacing a binary.
