---
title: "HTTPS with Caddy"
description: "Put an authenticated installation behind HTTPS and keep its health and administration interfaces private."
---

## Bootstrap an account on loopback

Use the [single-instance files](https://github.com/getio0909/memoswish-server/tree/main/deploy/single-instance). Start the daemon privately with `--config deploy/single-instance/bootstrap.toml serve`. Register the first account in the app and verify that you can sign back in. Stop the daemon before switching configuration.

## Configure the public origin

Make a private copy of `public.toml`. Keep the same data directory, `multi_tenant` mode and closed registration. Replace the example origin throughout, including MCP hosts/origins, CORS and OAuth URLs. The OAuth issuer and public base URL use the same HTTPS origin at its root; the resource ends in `/mcp`.

Start the daemon with that file. Point your DNS name at Caddy, allow certificate validation and keep Caddy's certificate storage persistent. Use the supplied Caddyfile with its sibling TLS snippet. Replace the example domain below with the configured host.

~~~sh title="Terminal"
cd deploy/single-instance
export MEMOSWISH_DOMAIN=learn.example.org
caddy validate --config Caddyfile --adapter caddyfile
caddy run --config Caddyfile --adapter caddyfile
~~~

## Verify the boundary

Visit `/v1/server-info` over HTTPS. Anonymous access to `/v1/decks` should return 401, and the existing account should still sign in. The template only forwards business paths and overrides the client IP header. Keep the backend on loopback and trust only the immediate proxy. Check `/readyz` on the private health listener.
