---
title: "Tokens and scopes"
description: "Give an MCP client the access it needs for one task and set an expiry."
---

## Issue a local API token

Stop the embedded server and other writers before running the CLI against its data directory. Use the same config and environment. This example issues a seven-day token to read the local owner's decks. For a specific multi-tenant user, supply `--email` with that user's address.

~~~sh title="Terminal"
memoswishd --data-dir ./data token create \
  --name deck-reader --scopes content:read --ttl-days 7
~~~

The command prints the plaintext once. Store it privately, restart the server and configure the client to send it as a Bearer token. Omitting scopes grants `*`; omitting the lifetime creates a token without an expiry.

## Match scopes to operations

Reading decks needs `content:read`. Saving cards needs `content:write`. Automatic speech can additionally require `content:read` and `tts:generate`; retaining imported Anki images requires `media:write`. Feed preview uses `feed:read`. Grant only the combination required by your chosen tool and options.

OAuth for remote clients is optional. Enable it explicitly on a multi-tenant HTTPS installation. An OAuth grant is bounded by the requested scopes and the user's current role.
