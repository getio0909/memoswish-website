---
title: "Run with Compose"
description: "Create a private workspace and run the RC image locally or behind Caddy."
---

The GHCR images for `linux/amd64` and `linux/arm64` are **Tier 2, best effort, outside E4 qualification**. The recipe defaults to `MEMOSWISH_VERSION=1.0.0-rc.1`. The [Compose directory](https://github.com/getio0909/memoswish/tree/main/deploy/compose) is scheduled for publication on main. Once available, copy the **entire directory**, including `.env.example`, `config/`, shell scripts and YAML overlays, to a dedicated installation directory. For the current public tarball, see [Install the server](../install-server/).

## Initialize the installation

Use Docker Engine 28+ with its Compose plugin, or rootless Podman with a working Compose provider. Have a Unix shell, OpenSSL, curl and local disk available. Run this in the copied directory. For Podman set `ENGINE=podman`.

~~~sh title="Terminal"
export ENGINE=docker
./init.sh
~~~

Keep `.env` and `.env.postgres-password` private. Give the installation a stable, unique `COMPOSE_PROJECT_NAME` in `.env`. If host port 8787 is busy, set `MEMOSWISH_LOCAL_PORT` to a free port in that file. Choose **one** backend before bootstrap.

**SQLite** stores the database, media and signing key in the project’s `data` volume. For a loopback installation use the local override.

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" "$@"; }
~~~

**PostgreSQL** uses a dedicated PostgreSQL 17 volume, with local assets and keys still in `data`. On a new installation select the overlay and profile below instead. Reuse this selection in every maintenance shell. Adding the overlay to an existing SQLite installation does not migrate the data.

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml:postgres.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" --profile postgres "$@"; }
~~~

## Create the owner and sign in

Replace the sample email and enter a strong password when prompted. The one-shot bootstrap starts a temporary daemon on its own container loopback, publishes no host port, creates the workspace owner and verifies password login. Once it exits successfully, start the normal service with registration closed.

~~~sh title="Terminal"
dc --profile bootstrap run --rm bootstrap owner@example.com
dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
~~~

Expect `ok` from port 8788 **inside** the container. On the host, enter `http://127.0.0.1:8787` in the app, using your chosen host port if different. Sign in with the new owner. This port is published only on host loopback. For USB access see [Connect](../connect/).

## Enable public HTTPS

Point DNS to the host and allow incoming TCP 80/443. Set `MEMOSWISH_DOMAIN=learn.example.com` in `.env` with your real hostname. Defaults are `MEMOSWISH_HTTP_PUBLISH=80` and `MEMOSWISH_HTTPS_PUBLISH=443`. Rootless engines need binding permission or forwarding from public 80/443 to the chosen high ports. Keep the project, volumes and password file. Stop the local stack before switching manifests. For PostgreSQL append `:postgres.yaml` to the public selection below and keep the postgres profile.

~~~sh title="Terminal"
dc down
export COMPOSE_FILE=compose.yaml:public.yaml
dc config >/dev/null && dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
~~~

Expect `ok` internally and **401** over HTTPS. Sign in with the original owner at the HTTPS base URL. The explicit public manifest selection omits the local port mapping. Caddy keeps its certificates in `caddy_data`.

## Backup and rollback

Before changing versions, retain the old image tag and digest. Stop all writers and use `backup.sh` to capture the installation directory and cold volumes. Verify `SHA256SUMS`. Restore to a fresh project with the original pinned image, replay deletion and revocation records, then validate the owner, deck and media privately. The recipe includes full commands for [PostgreSQL](https://github.com/getio0909/memoswish/tree/main/deploy/compose#optional-postgresql), [cold backup and restore](https://github.com/getio0909/memoswish/tree/main/deploy/compose#cold-backup-and-restore) and [upgrade and rollback](https://github.com/getio0909/memoswish/tree/main/deploy/compose#upgrade-and-rollback).
