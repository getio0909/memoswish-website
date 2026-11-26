---
title: "Backup and restore"
description: "Take a cold backup of a single installation and rehearse restoring it into an isolated directory."
---

## Stop writes and capture the installation

These scripts cover Linux, local assets and either the default SQLite file or a dedicated PostgreSQL database. Use the original binary, matching scripts and migrations, Node, flock and GNU mv. SQLite needs sqlite3 with VACUUM INTO support. Stop every writer, including stdio and external database or asset writers. Use the same configuration, working directory and service environment as the daemon.

Substitute your installed paths. The backup parent must exist, outside the data tree; the destination must be new.

~~~sh title="Terminal"
umask 077
scripts/backup-embedded /srv/memoswish/data /secure/backups/study-before-upgrade \
  --memoswishd /opt/memoswish/memoswishd --config /etc/memoswish/memoswishd.toml
(cd /secure/backups/study-before-upgrade && sha256sum --check --strict SHA256SUMS)
~~~

## Restore and verify

~~~sh title="Terminal"
scripts/restore-embedded /secure/backups/study-before-upgrade /srv/study-restored \
  --memoswishd /opt/memoswish/memoswishd
~~~

Restore to a new directory using the exact original binary. Before accepting traffic, check login, media and review history. Reconcile deletions, consent withdrawals and credential revocations since the snapshot against independent records.

:::caution
Snapshots include credentials and effective configuration. Store them encrypted, limit access, and only restore trusted backups. Keep the original binary and back up external voices, certificates and service configuration separately.
:::

## PostgreSQL with local assets

Supply `--database-url postgres:///memoswish` to the backup command. For restore, create a new empty database from template0 and pass its URL to the restore script. Use matching PostgreSQL major versions for clients, source and target, including pg_dump and pg_restore. Recreate roles and grants separately.
