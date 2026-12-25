---
title: "Connect to your server"
description: "Pick an address your device can reach and sign in to the right workspace."
---

## Public community

A build configured for the public community opens it by default on first launch. Start with the public feed or search, then create an account when you want to join or publish a deck. The app uses your saved server on later launches. Builds without a default community server start with manual server entry.

When you add a community deck as a guest, a short form asks for your email, a password and your name. To use another server, tap **Change server**.

To learn what guests and signed-in users can do, see [Community](../../community/).

## Move between servers

You can start on the public server and move to your own later, or the other way round.

1. In **My space → Settings**, open **Back up or move** and save the backup. It holds all your decks with their pictures and sound, and what you know about each card.
2. Sign out, then sign in to the other server.
3. Open **Back up or move** there and restore the file.

Due dates, favorites, paused cards and decks you left out of **All decks** are as they were. Your streak, daily history and the decks you shared stay on the old server. A deck with more than 8 MB of pictures and sound is saved as text only, and one with more than 500 cards is split into parts. The app lists both after saving. Restoring the same file twice adds nothing twice.

Study progress needs a 1.4.0 server on both sides. With an older server, only the cards move.

## Local development

On the server machine, check `http://127.0.0.1:8787/v1/server-info`. Enter only the base URL in the app. On a desktop that runs the server, use `http://127.0.0.1:8787`. On a phone, loopback points to the phone itself.

For a USB-connected Android development device, forward its loopback port to the computer running the daemon. Then enter the same loopback URL in the app.

~~~sh title="Terminal"
adb reverse tcp:8787 tcp:8787
~~~

To create the first workspace owner from a clean client, follow [loopback account setup](../https/) before switching to your public origin.

## Remote access

For a remote installation, use its [authenticated HTTPS origin](../https/), for example `https://learn.example.org`. Choose self-hosted mode. Sign in when a multi-tenant server prompts you. If registration is closed, use the account the operator set up.

If the connection fails, check the API from the device's network and verify the certificate and hostname. The base URL should omit `/mcp` and `/v1`.
