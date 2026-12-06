---
title: "Upgrading"
description: "Prepare the RC installation for the staged 1.0.0 server, then rehearse the upgrade and rollback."
---

## From v1.0.0-rc.1 to the 1.0.0 preview

The starting point is the [public server RC](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1). The final binary and matching recovery materials are still pending qualification. Once they are promoted, get the new tarball and matching tools from [Server Releases](https://github.com/getio0909/memoswish-server/releases), and verify the exact component commit, checksum and provenance listed on [Download](../../download/). Keep the RC binary even if its version output reads `1.0.0`. Its file digest identifies the executable you can restore with.

## Prepare the existing installation

Record the effective store path or database URL, local asset path, service working directory, configuration, keys, and a deck with media and review history. Check units, environment files, scripts and CI for `LEARNTOK_*`. Remove those entries and configure the documented `MEMOSWISH_*` equivalents. Any old variable blocks startup, even an empty one or an old/new pair.

The default SQLite file is still `learntok.db`. Keep `jwt_secret` and the existing data and asset directories to preserve authentication and stored content. The Bearer challenge uses realm `learntok`. The compatibility header `x-learntok-client-ip` and the metrics `learntok_build_info`, `learntok_http_requests_total` and `learntok_tts_engines_registered` keep their wire names. Existing device storage keys stay stable within the same app sandbox.

## Rehearse on your backend

1. Close ingress and stop the service, stdio MCP and every other writer. Use the matching RC scripts for a [cold backup and isolated restore](../backup/). Preserve the pre-upgrade snapshot, the original binary, and the keys and configuration.
2. **SQLite with local files:** restore the database, assets and keys together. **PostgreSQL with local files:** restore with same-major tools into a fresh `template0` database and a new data directory. Verify that the restored configuration points to the isolated store. Confirm the old server can read the known deck, then stop it.
3. With clients still disconnected, replace the executable with the verified new one. Start the embedded server with the same effective configuration, database and data directory as the installation being upgraded. On both backends, startup applies embedded migrations. Stop if it rejects the migration history.
4. Check readiness, sign in as the existing owner, open the known deck and its media, submit a review, and confirm its recorded feedback. Check pending cleanup. After a successful rehearsal, repeat the stopped, backed-up procedure for the live installation. Reopen traffic only after validating it.

## Roll back

Stop and isolate the failed installation. Restore the pre-upgrade backup into a fresh location (and a fresh database for PostgreSQL) with the original RC executable. Reconcile deletions, revocations and any writes acknowledged after cutover. Validate privately before directing clients back. Keep the migrated database away from the older binary. For device updates, see [Android](../android/).
