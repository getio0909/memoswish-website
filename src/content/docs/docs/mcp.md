---
title: "MCP overview"
description: "Connect a Model Context Protocol client to create study material, add media or inspect a review feed."
---

## Choose a transport

For a trusted local client, launch `memoswishd mcp-stdio`. Without a token the process acts as the local owner. Use an absolute binary path and an explicit data directory. The embedded installation lock allows only one writer; stop the HTTP server first or connect through its HTTP endpoint instead.

~~~json title="MCP client configuration"
{
  "mcpServers": {
    "memoswish": {
      "command": "/opt/memoswish/memoswishd",
      "args": ["--data-dir", "/srv/memoswish/data", "mcp-stdio"]
    }
  }
}
~~~

## Connect over HTTP

Use Streamable HTTP at `https://learn.example.org/mcp`, substituting your server origin. Configure a scoped bearer token in the client's secret storage or use OAuth when enabled on an authenticated deployment. The transport uses POST. After initialization, request `tools/list` for names and input schemas.

## Create your first material

Use `deck_list` to find a deck, or `deck_create` to make one. Preview text with `material_slice` before saving. Use `feed_preview` to inspect prospective cards. See [tokens and scopes](../tokens/) and the [complete catalog](../tools/).
