---
title: "Run with Compose"
description: "Set up a private workspace and run the server image locally or behind Caddy."
---

The GHCR images for `linux/amd64` and `linux/arm64` are **Tier 2, best effort, outside E4 qualification**. The recipe defaults to the current release, `MEMOSWISH_VERSION=1.5.0`. An existing `.env` keeps its own version, so change it there when you upgrade. To pin the published index, use `1.5.0@sha256:cd66a83b8e0a6e68674a77db028eccd580cd2bea570662538a19749c7429d3d7`. The [Compose directory](https://github.com/getio0909/memoswish/tree/main/deploy/compose) is published on main. Copy the **entire directory** to a dedicated installation directory. That includes `.env.example`, `config/`, the shell scripts and the YAML overlays. For the current public tarball, see [Install the server](../install-server/).

## Initialize the installation

You need Docker Engine 28+ with its Compose plugin, or rootless Podman with a working Compose provider. You also need a Unix shell, OpenSSL, curl and local disk. Run the following in the copied directory. For Podman, set `ENGINE=podman`.

~~~sh title="Terminal"
export ENGINE=docker
./init.sh
~~~

Keep `.env` and `.env.postgres-password` private. Give the installation a stable, unique `COMPOSE_PROJECT_NAME` in `.env`. If host port 8787 is busy, set `MEMOSWISH_LOCAL_PORT` to a free port in that file. Choose **one** backend before bootstrap.

**SQLite** stores the database, media and signing key in the project's `data` volume. For a loopback installation, use the local override.

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" "$@"; }
~~~

**PostgreSQL** uses a dedicated PostgreSQL 17 volume, while local assets and keys stay in `data`. On a new installation, select the overlay and profile below instead. Reuse this selection in every maintenance shell. Adding the overlay to an existing SQLite installation does not migrate the data.

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml:postgres.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" --profile postgres "$@"; }
~~~

## Create the owner and sign in

Replace the sample email and enter a strong password when prompted. The one-shot bootstrap starts a temporary daemon on its own container loopback and publishes no host port. It creates the workspace owner and verifies password login. Once it exits successfully, start the normal service with registration closed.

~~~sh title="Terminal"
dc --profile bootstrap run --rm bootstrap owner@example.com
dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
~~~

Port 8788 should return `ok` **inside** the container. On the host, enter `http://127.0.0.1:8787` in the app, or your chosen host port if it differs. Sign in with the new owner. This port is published only on host loopback. For USB access, see [Connect](../connect/).

## Enable public HTTPS

Point DNS to the host and allow incoming TCP 80/443. In `.env`, set `MEMOSWISH_DOMAIN=learn.example.com` using your real hostname. The defaults are `MEMOSWISH_HTTP_PUBLISH=80` and `MEMOSWISH_HTTPS_PUBLISH=443`. Rootless engines need permission to bind these ports, or forwarding from public 80/443 to the chosen high ports. Keep the project, volumes and password file. Stop the local stack before switching manifests. For PostgreSQL, append `:postgres.yaml` to the public selection below and keep the postgres profile.

~~~sh title="Terminal"
dc down
export COMPOSE_FILE=compose.yaml:public.yaml
dc config >/dev/null && dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
~~~

Internally you should see `ok`, and over HTTPS you should see **401**. Sign in with the original owner at the HTTPS base URL. Because the public manifest is selected explicitly, the local port mapping is not loaded. Caddy keeps its certificates in `caddy_data`.

## Backup and rollback

Before changing versions, retain the old image tag and digest. Stop all writers, then use `backup.sh` to capture the installation directory and cold volumes. Verify `SHA256SUMS`. Restore to a fresh project with the original pinned image and replay deletion and revocation records. Then validate the owner, deck and media privately. The recipe includes full commands for [PostgreSQL](https://github.com/getio0909/memoswish/tree/main/deploy/compose#optional-postgresql), [cold backup and restore](https://github.com/getio0909/memoswish/tree/main/deploy/compose#cold-backup-and-restore) and [upgrade and rollback](https://github.com/getio0909/memoswish/tree/main/deploy/compose#upgrade-and-rollback).
