---
title: "Upgrading"
description: "Rehearse a source revision change with a complete backup and a way back to the previous installation."
---

## Before changing revisions

Record the server and app revisions, the old binary and the configuration used by the service. Build the new server separately. Check the repositories' [change history](../../changelog/) for migration or protocol changes. Test the new pair against an isolated restoration first.

## Switch the installation

1. Close incoming traffic and stop all writers. Make and verify a [cold backup](../backup/).
2. Keep the old executable. Start the new embedded server with the same configuration and data directory. Startup applies the database migrations.
3. Check readiness, sign in with the app and verify a deck, its media and a review before reopening access.

## Recover from failure

Keep the failed installation isolated for diagnosis. Restore the pre-upgrade snapshot to a fresh location with its original binary. Reconcile subsequent deletions and revocations before switching traffic. Running an older binary on a newly migrated database is unsafe.
