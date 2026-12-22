---
title: "HTTPS with Caddy"
description: "Create the first workspace owner on loopback, close registration, and verify the HTTPS boundary."
---

## Create the first owner on loopback

After [verifying the 1.0.4 download](../../download/#verify-the-server-download), open Bash in a new, empty installation directory next to `server-1.0.4`. The deployment helpers archive holds the matching templates, Caddy wrapper and recovery tools. The example uses the x86_64 tarball. Keep this directory for both launches. Port 8787 serves the API and port 8788 serves private health checks. Both must be free on loopback.

~~~sh title="Terminal"
umask 077
tar -xzf ../server-1.0.4/memoswishd-1.0.4-x86_64-unknown-linux-gnu.tar.gz &&
mkdir helpers && tar -xzf ../server-1.0.4/memoswish-deployment-helpers.tar.gz -C helpers &&
cp helpers/deploy/single-instance/{bootstrap,public}.toml . &&
./memoswishd --config ./bootstrap.toml --data-dir "$PWD/data" serve
~~~

The tagged `bootstrap.toml` enables registration in `multi_tenant` mode. If you use a USB-connected Android device, first run the following on the server computer.

~~~sh title="Terminal"
adb reverse tcp:8787 tcp:8787
~~~

In the Memoswish app, choose self-hosted, enter `http://127.0.0.1:8787`, and register the workspace owner. Sign out and sign back in to verify the password. Stop the foreground daemon with Ctrl+C. To move content from an earlier single-user `local` workspace, [export and import a portable DeckPack](../decks/).

## Close registration and start Caddy

Edit the installation copy of `public.toml`. Keep `mode = "multi_tenant"`, `registration_open = false`, both loopback binds, the original data directory, and the original keys. Replace every `learn.example.com` with your hostname. Use the HTTPS origin for the CORS and MCP allowed origins, the bare host for MCP allowed hosts, and the origin for the OAuth issuer and public base URL. The resource ends in `/mcp`. The `legacy` password profile supports password login without email recovery. Restart from the installation directory.

~~~sh title="Terminal"
./memoswishd --config ./public.toml --data-dir "$PWD/data" serve
~~~

Point the public DNS A record (and AAAA, if reachable) to Caddy, and allow inbound TCP 80/443. Install Caddy (the tagged template specifies 2.11.9), and give its service account permission to bind those ports and write its persistent certificate storage. In a separate shell in the installation directory, set your real hostname below. Run the tagged wrapper with its sibling `legacy-environment.sh` present. The Caddyfile imports `tls-acme.caddy` from the same directory.

~~~sh title="Terminal"
cd helpers/deploy/single-instance
export MEMOSWISH_DOMAIN=learn.example.com
../../scripts/run-caddy caddy validate --config Caddyfile --adapter caddyfile &&
  ../../scripts/run-caddy caddy run --config Caddyfile --adapter caddyfile
~~~

Caddy forwards the business routes and supplies its own `X-Real-IP`. The daemon trusts only the immediate loopback proxy. Health, metrics, and administration stay on loopback.

## Verify the public boundary

Use your domain below and leave curl certificate validation enabled. For the registration probe, put a valid registration body in a private `registration.json` file, with the fields `email`, `password`, and `display_name` for a disposable test owner. The probes should return `ok`, server JSON, **401** for anonymous decks, and **403** for registration. Finally, point the app at the HTTPS base URL, sign in with the original owner, and open the workspace.

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8788/readyz
curl --fail https://learn.example.com/v1/server-info
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
curl -sS -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' \
  --data-binary @registration.json https://learn.example.com/v1/auth/sessions/register
~~~
