---
title: "HTTPS with Caddy"
description: "Create the first workspace owner privately, close registration and verify the HTTPS boundary."
---

## Create the first owner on loopback

After [verifying the RC](../../download/), open Bash in a new, empty installation directory next to `server-rc`. The example uses the x86_64 tarball. Keep this directory for both launches. Port 8787 is the API and 8788 is private health. Both must be free on loopback.

~~~sh title="Terminal"
set -e
umask 077
tar -xzf ../server-rc/memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz
git clone --depth 1 --branch v1.0.0-rc.1 https://github.com/getio0909/memoswish-server.git source
test "$(git -C source rev-parse HEAD)" = 72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c
cp source/deploy/single-instance/{bootstrap,public}.toml .
./memoswishd --config ./bootstrap.toml --data-dir "$PWD/data" serve
~~~

The tagged `bootstrap.toml` enables registration in `multi_tenant` mode. In the community app choose self-hosted, enter `http://127.0.0.1:8787` and register the workspace owner. For a USB-connected Android device run the following on the server computer first. Sign out and sign back in to verify the password. Stop the foreground daemon with Ctrl+C. To move content from an earlier single-user `local` workspace, [export and import a portable DeckPack](../decks/).

~~~sh title="Terminal"
adb reverse tcp:8787 tcp:8787
~~~

## Close registration and start Caddy

Edit the installation copy of `public.toml`. Keep `mode = "multi_tenant"`, `registration_open = false`, both loopback binds, the original data directory and keys. Replace every `learn.example.com` with your hostname. CORS and MCP allowed origins use the HTTPS origin, MCP allowed hosts uses the bare host, OAuth issuer and public base URL use the origin, and the resource ends in `/mcp`. The `legacy` password profile supports password login without email recovery. Restart from the installation directory.

~~~sh title="Terminal"
./memoswishd --config ./public.toml --data-dir "$PWD/data" serve
~~~

Point the public DNS A record (and AAAA if reachable) to Caddy and allow inbound TCP 80/443. Install Caddy (the tagged template specifies 2.11.9) and give its service account permission to bind those ports and write its persistent certificate storage. In a separate shell in the installation directory, set your real hostname below. Run the tagged wrapper with its sibling `legacy-environment.sh` present. The Caddyfile imports `tls-acme.caddy` from the same directory.

~~~sh title="Terminal"
cd source/deploy/single-instance
export MEMOSWISH_DOMAIN=learn.example.com
../../scripts/run-caddy caddy validate --config Caddyfile --adapter caddyfile &&
  ../../scripts/run-caddy caddy run --config Caddyfile --adapter caddyfile
~~~

Caddy forwards the business routes and supplies its own `X-Real-IP`. The daemon trusts only the immediate loopback proxy. Health, metrics and administration stay on loopback.

## Verify the public boundary

Use your domain below and leave curl certificate validation enabled. For the registration probe, put a valid registration body (fields `email`, `password` and `display_name` for a disposable test owner) in a private `registration.json` file. The probes should return `ok`, server JSON, **401** for anonymous decks and **403** for registration. Finally point the app at the HTTPS base URL, sign in with the original owner and open the workspace.

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8788/readyz
curl --fail https://learn.example.com/v1/server-info
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
curl -sS -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' \
  --data-binary @registration.json https://learn.example.com/v1/auth/sessions/register
~~~
