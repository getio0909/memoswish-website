---
title: "Upgrading"
description: "Upgrade a 1.0.3 or 1.0.4 server to 1.1.0, or prepare the server RC installation for 1.1.0 and rehearse the upgrade and rollback."
---

## From 1.0.3 or 1.0.4 to 1.1.0

1.1.0 needs no data migration, and your existing configuration still works. You can go straight from 1.0.3. Get the 1.1.0 tarball from [Server Releases](https://github.com/getio0909/memoswish-server/releases/tag/v1.1.0) and verify it as on the [download page](../../download/#verify-the-server-download). Stop the service, take a [cold backup](../backup/), replace the executable, start it with the same configuration and data directory, and check readiness and sign-in. Keep the old executable and backup until you are satisfied.

- **Split deployments:** stop the API, worker and maintenance roles and upgrade them together. The 1.1.0 API hands external explanations to the worker, and a 1.0.x worker does not pick them up. The API’s legal pages now disclose the external AI recipient when explanations are enabled, so check your privacy notice first.
- **MCP limits:** reading an MCP resource now counts toward the monthly `mcp_calls` limit. Raise the limit if your clients read resources often.

## From v1.0.0-rc.1 to 1.1.0

The starting point is the [previous server RC](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1). Get the 1.1.0 tarball and `memoswish-deployment-helpers.tar.gz` from [Server Releases](https://github.com/getio0909/memoswish-server/releases/tag/v1.1.0). Verify the downloads using the release’s checksums and provenance. Keep the RC binary. Its version output reads `1.0.0`, and the recovery tools identify it by its file digest.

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
