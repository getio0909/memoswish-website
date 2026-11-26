---
title: "PostgreSQL"
description: "Use a dedicated PostgreSQL database while keeping assets and installation keys in the data directory."
---

## Start a fresh installation

The default build includes the PostgreSQL driver. Create a database owned by the application role and give it permission to create its schema. This example uses a local Unix socket and peer authentication; run it as the matching database role. Stop any server already using the same port.

~~~sh title="Terminal"
createdb memoswish
./server/target/release/memoswishd --database-url postgres:///memoswish --data-dir ./pg-data serve
~~~

## Choose a connection setting

Set `database_url` in TOML, `MEMOSWISH_DATABASE_URL` in the service environment, or use the global `--database-url` option above. If unset, storage defaults to SQLite. Selecting a new database starts a separate installation; existing SQLite rows are not transferred.

Keep the data directory on persistent storage. A database dump alone omits local media and keys. Use the [PostgreSQL recovery procedure](../backup/) for a complete installation.
