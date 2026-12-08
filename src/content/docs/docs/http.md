---
title: "HTTP API overview"
description: "Find the app API, feed endpoints and operational probes on a running installation."
---

## Inspect a local instance

On the default loopback single-user installation:

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/v1/decks
~~~

For an authenticated installation use the HTTPS base and an appropriate Bearer credential. Keep credentials out of URLs.

## App endpoints

The current development HTTP JSON protocol is `2.29.0`. Read the version advertised by the server you connect to through `GET /v1/server-info`. See the [protocol changes](../../changelog/#http-json-protocol).

<div class="doc-table" tabindex="0" role="region" aria-label="Scrollable reference table">

| Request | Purpose |
| --- | --- |
| `GET /v1/server-info` | Inspect server information and capabilities. |
| `GET /v1/decks` | List decks visible in the workspace. |
| `GET /v1/decks/{deck_id}/cards` | List a deck's cards. |
| `GET /v1/feed` | Request a review feed. |
| `POST /v1/feedback` | Submit learning events. |
| `GET /v1/privacy/state` | Read the caller's privacy state. |

</div>

See the [wire schemas and fixtures](https://github.com/getio0909/memoswish/tree/main/protocol) for request and response shapes.

## Operator endpoints

`/livez` reports process liveness and `/readyz` reports readiness on the health listener. The single-instance templates use port 8788 for probes. Keep the admin interface and metrics private. Remote MCP clients use [Streamable HTTP](../mcp/) at `POST /mcp`.
