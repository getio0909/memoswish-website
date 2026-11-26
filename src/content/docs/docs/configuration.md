---
title: "Configuration"
description: "Set up a single instance with TOML and inspect the effective settings before restarting it."
---

## Start with a local configuration

Save this file beside the server checkout, or pass an absolute path. Fixing the health port makes the probes predictable.

~~~toml title="memoswishd.toml"
mode = "single_user"
bind = "127.0.0.1:8787"
health_bind = "127.0.0.1:8788"
data_dir = "data"

[tts]
default_engine = "unconfigured"
~~~

From the repository root, run the following with the path to your configuration. The first command prints the redacted effective settings.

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
| `seed_demo` | `true` | Seed an empty deck collection |
| `tts.default_engine` | `"unconfigured"` | Speech synthesis |
| `feed.desired_retention` | `0.9` | Target recall probability |

</div>

:::note
For settings with overrides, a CLI flag wins over the environment, which wins over TOML and then built-in defaults. Restart the daemon after changing the configuration.
:::

The [example TOML](https://github.com/getio0909/memoswish-server/blob/main/server/config/memoswishd.example.toml) also covers storage, MCP hosts, identity providers and speech adapters.
