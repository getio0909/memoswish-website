---
title: "Upgrading"
description: "Upgrade a 1.0.3 or later server to 1.9.2, go back if you need to, or rehearse the upgrade from the server RC."
---

## From 1.0.3 or later to 1.9.2

You can go straight to 1.9.2 from 1.0.3 or any later version, and your existing configuration still works. 1.4.0 and later, up to 1.9.2, add no database change of their own. **Coming from 1.2.0 or earlier, the upgrade does change the database, and those versions can’t open it afterwards, so take a backup first.**

1. Get the 1.9.2 tarball from [Server Releases](https://github.com/getio0909/memoswish-server/releases/tag/v1.9.2) and verify it as on the [download page](../../download/#verify-the-server-download).
2. Stop the service and take a [cold backup](../backup/) with the version you’re running now. Keep that version’s executable with the backup.
3. Replace the executable and start it with the same configuration and data directory. Cards, review history, sign-ins and saved due dates stay as they were.
4. Check readiness, sign in and open a deck.

The app and the server can be upgraded in either order. Apps from 1.0.3 onwards work with a 1.9.2 server and study the way they did before. On an older server, the 1.9.2 app hides what that server can’t do: the fairer schedule, reviews that don’t all fall on one day and six ready-made decks need 1.9.0, adding a list to a deck you have and searching in a deck need 1.7.0, a daily number of reviews and files from a current Anki need 1.6.0, the list of decks you’ve made public needs 1.5.0, moving study progress and choosing the community order need 1.4.0, and studying without a connection needs 1.3.0. Cards sent to a phone before the upgrade keep the old scoring, even if their feedback arrives later.

- **Split deployments:** stop the API, worker and maintenance roles, run the 1.9.2 migrator, then start all roles on 1.9.2 together.
- **Servers with open sign-up:** if accounts have no storage limit, the server says so in its log at start. See the [checklist for a server many people use](../install-server/#before-many-people-use-it).
- **From 1.2.0 or earlier:** since 1.3.0, studying has an end and community cards are browsed separately. See the [changelog](../../changelog/#130).
- **From 1.1.0 or earlier:** holding a card has counted as a hard recall instead of a forgotten one since 1.2.0. See the [changelog](../../changelog/#120) for what else changed.
- **From 1.0.x:** 1.1.0 also changed two things. When external explanations are enabled, the API’s legal pages disclose the AI recipient, so check your privacy notice first. Reading an MCP resource counts toward the monthly `mcp_calls` limit, so raise it if your clients read resources often.

### Go back to the earlier version

If you came from 1.3.0 or later, stop 1.9.2 and start the executable you had before on the same database and data directory. Let your apps connect once first, because versions before 1.9.0 don’t accept answers to cards that 1.9.0 or later handed out.

Versions before 1.3.0 refuse to start on the upgraded database. Stop 1.9.2, then use the earlier version’s executable and helpers to [restore the backup](../backup/) into a new directory, and a new database for PostgreSQL. Anything studied or edited after the backup is lost.

## From v1.0.0-rc.1 to 1.9.2

The starting point is the [previous server RC](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1). Get the 1.9.2 tarball and `memoswish-deployment-helpers.tar.gz` from [Server Releases](https://github.com/getio0909/memoswish-server/releases/tag/v1.9.2). Verify the downloads using the release’s checksums and provenance. Keep the RC binary. Its version output reads `1.0.0`, and the recovery tools identify it by its file digest.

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
