---
title: "Quick start"
description: "Run the server and review your first demo cards on a Linux desktop."
---

## Start the server

Install stable Rust, a C/C++ toolchain, CMake, Git and GNU Make. Run this in a terminal and leave it open. On first startup the default configuration creates a local SQLite database and seeds demo content if there are no decks.

~~~sh title="Terminal"
git clone https://github.com/getio0909/memoswish.git
cd memoswish
make run-server
~~~

In a second terminal, check that the API responds with JSON.

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
~~~

## Open the feed

Install Flutter, the Linux desktop build tools and the libsecret development headers. In a graphical session, open a terminal in the directory where you cloned the repository.

~~~sh title="Terminal"
cd memoswish/apps/mobile
flutter pub get
flutter run -d linux
~~~

Choose the self-hosted connection and enter `http://127.0.0.1:8787`. Open a deck, swipe to the next card and tap to flip. For a phone, follow the [Android build](../android/) and [connection guide](../connect/).

:::note
Single-user mode treats an unauthenticated caller as the local owner. Keep this server on loopback. Use the [HTTPS setup](../https/) before offering access to other people.
:::
