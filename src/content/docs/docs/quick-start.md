---
title: "Quick start"
description: "Run the server and review your first demo cards on a Linux desktop."
---

## Start the previous server RC

Follow the [download and verification steps for v1.0.0-rc.1](../../download/#previous-server-release-candidate). In the `server-rc` directory, run the commands below for Linux x86_64. For Linux aarch64, use the verified aarch64 filename instead. For the latest release, follow [Install the server](../install-server/).

~~~sh title="Terminal"
mkdir server && tar -xzf memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz -C server
cd server
./memoswishd --data-dir ./data serve
~~~

Starting with an empty `./data` creates a SQLite database and demo decks. Leave the server running. In another terminal, run the commands below. The first should return JSON and the second should return `ok`.

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/readyz
~~~

For a container installation, see [Compose](../compose/). For the Rust build or a systemd service, see [Install the server](../install-server/).

## Open the feed

Install Flutter, the Linux desktop build tools and the libsecret development headers. In a graphical session, open a terminal in the directory where you want to keep the app source.

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish/apps/mobile
flutter pub get
flutter run -d linux
~~~

Choose the self-hosted connection and enter `http://127.0.0.1:8787`. Open a deck, swipe to the next card and tap to flip it. To use a phone, follow the [Android build](../android/) and [connection guide](../connect/).

:::note
Single-user mode treats an unauthenticated caller as the local owner. Keep this server on loopback. Use the [HTTPS setup](../https/) before offering access to other people.
:::
