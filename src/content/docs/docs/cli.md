---
title: "Command line"
description: "Use memoswishd to run a server, inspect its settings or perform local maintenance."
---

## Find commands and flags

Run these examples with the built binary on your PATH, or substitute its full path. Global options include `--config`, `--bind`, `--data-dir`, `--database-url`, `--profile` and `--role`.

~~~sh title="Terminal"
memoswishd --help
memoswishd token create --help
memoswishd --config ./memoswishd.toml config
~~~

## Common operations

<div class="doc-table" tabindex="0" role="region" aria-label="Scrollable reference table">

| Command | Purpose |
| --- | --- |
| `serve` | Start the HTTP API and enabled MCP endpoint; default subcommand. |
| `mcp-stdio` | Serve MCP on standard input and output. |
| `config` | Print effective settings with secrets redacted. |
| `seed` | Seed demo content in the local single-user tenant. |
| `token create` | Issue an API token. |
| `content-orphan-report` | Report orphan content without running migrations or cleanup. |

</div>

Local writers acquire the embedded installation lock. Stop the daemon before seeding or issuing a token. See [tokens and scopes](../tokens/) and [cold recovery](../backup/) for worked examples.
