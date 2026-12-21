---
title: "Backup and restore"
description: "Take a cold backup of SQLite or PostgreSQL, then restore the whole installation in isolation."
---

## Get the tools for the installed binary

For 1.0.3, from the directory that holds `server-1.0.3`, extract the verified `memoswish-deployment-helpers.tar.gz` from the [same release](../../download/#verify-the-server-download) into a new `helpers` directory and run the remaining commands from there. It contains `scripts/backup-embedded`, `scripts/restore-embedded`, their shared helpers and the full migrations tree.

~~~sh title="Terminal"
mkdir helpers && tar -xzf server-1.0.3/memoswish-deployment-helpers.tar.gz -C helpers
cd helpers
~~~

For an installation still on v1.0.0-rc.1, keep the original verified binary and the [server source at the RC commit](https://github.com/getio0909/memoswish-server/tree/72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c). The binary tarball omits the recovery tools, so clone the tag below. Run the remaining commands from that checkout. Keep `scripts/backup-embedded`, `scripts/restore-embedded`, their shared `scripts/backup-embedded.mjs` and environment helpers, and the full `server/crates/memoswish-storage/migrations/` tree together.

~~~sh title="Terminal"
git clone --depth 1 --branch v1.0.0-rc.1 https://github.com/getio0909/memoswish-server.git source
cd source
git rev-parse HEAD
~~~

The output should be `72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c`. On Linux, you need Node, util-linux flock and GNU mv. Stop every writer, including the daemon, stdio MCP, CLI jobs and any external database or asset writers. Supply the same effective environment, configuration, keys and absolute data path that the service uses, and substitute your own paths below. Use a new snapshot directory in an existing private parent outside the data tree.

## SQLite with local assets

Install sqlite3 with `VACUUM INTO` support. Take the cold snapshot and check every checksum. Then restore a trusted snapshot to a new directory on an isolated host.

~~~sh title="Terminal"
scripts/backup-embedded /srv/memoswish/data /secure/backups/study-sqlite \
  --memoswishd /opt/memoswish/memoswishd --config /etc/memoswish/memoswishd.toml
(cd /secure/backups/study-sqlite && sha256sum --check --strict SHA256SUMS)
~~~

~~~sh title="Terminal"
scripts/restore-embedded /secure/backups/study-sqlite /srv/study-restored \
  --memoswishd /opt/memoswish/memoswishd
~~~

## PostgreSQL with local assets

For a dedicated PostgreSQL database, keep all writers stopped until the database dump, local files and keys have been captured together. Use `psql`, `pg_dump` and `pg_restore` of the same major version as both servers. The examples use a local socket. Use peer authentication or a private `PGPASSFILE`. Recreate the required roles and grants on the isolated target.

~~~sh title="Terminal"
scripts/backup-embedded /srv/memoswish/data /secure/backups/study-pg \
  --memoswishd /opt/memoswish/memoswishd --config /etc/memoswish/memoswishd.toml \
  --database-url postgres:///memoswish
(cd /secure/backups/study-pg && sha256sum --check --strict SHA256SUMS)
~~~

Create an empty target from `template0`. The restore helper rebinds the restored configuration to that database. If the SQL step succeeds but file publication fails, keep the partial target isolated and retry with a fresh database and directory.

~~~sh title="Terminal"
createdb --template=template0 memoswish_restore &&
  scripts/restore-embedded /secure/backups/study-pg /srv/study-restored \
  --memoswishd /opt/memoswish/memoswishd --database-url postgres:///memoswish_restore
~~~

## Validate before reopening

Both restore commands write files and leave the daemon stopped. Keep snapshots encrypted, and retain the original binary, original JWT/OIDC keys, service configuration, certificates and external voices separately. The restored effective configuration (`learntokd.toml`) contains secrets. Check the database target and asset paths before you start anything.

Keep ingress and external transfers closed. Before serving restored content, replay independent post-snapshot deletion, withdrawal and revocation records, following the [privacy recovery runbook](https://github.com/getio0909/memoswish/blob/main/docs/privacy/recovery-runbook.md). Use the original binary, the restored TOML, an explicit **new** data directory and a clean environment without inherited `MEMOSWISH_*` or `DATABASE_URL` overrides. On the isolated host, check `/readyz`, owner login, a known deck and its media and review history.

~~~sh title="Terminal"
/opt/memoswish/memoswishd --config /srv/study-restored/learntokd.toml \
  --data-dir /srv/study-restored/data --bind 127.0.0.1:8787 serve
~~~
