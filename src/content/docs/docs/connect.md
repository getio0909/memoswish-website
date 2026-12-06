---
title: "Connect to your server"
description: "Choose an address your device can reach and sign in to the right workspace."
---

## Local development

On the server machine, check `http://127.0.0.1:8787/v1/server-info`. Enter only the base URL in the app. On a desktop running the server, use `http://127.0.0.1:8787`. A phone's loopback points to the phone itself.

For a USB-connected Android development device, forward its loopback port to the computer running the daemon. Then enter the same loopback URL in the app.

~~~sh title="Terminal"
adb reverse tcp:8787 tcp:8787
~~~

To create the first workspace owner from a clean client, follow [loopback account setup](../https/) before switching to your public origin.

## Remote access

For a remote installation use its [authenticated HTTPS origin](../https/), for example `https://learn.example.org`. Choose self-hosted mode. Sign in when prompted by a multi-tenant server. If registration is closed, use the account set up by the operator.

If connection fails, check the API from the device's network and verify the certificate and hostname. The base URL should omit `/mcp` and `/v1`.
