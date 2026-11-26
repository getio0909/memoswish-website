---
title: "Speech engines"
description: "Choose a local voice or configure a provider when your decks need spoken audio."
---

## Enable a local voice

A fresh installation uses `unconfigured`. Reading and importing still work. Install the eSpeak NG executable and language data on the server, then check the voices available to its service account.

~~~sh title="Terminal"
espeak-ng --voices
~~~

~~~toml title="memoswishd.toml"
[tts]
default_engine = "espeak-ng"
auto_detect_espeak = false
~~~

Restart the daemon, inspect `tts_engines` through MCP, then request speech for a card. eSpeak word alignment is estimated. A synthesis error does not silently substitute a demo sound.

## Other adapters

The [example configuration](https://github.com/getio0909/memoswish-server/blob/main/server/config/memoswishd.example.toml) supports command and HTTP adapters. Command adapters can read text on stdin and return WAV on stdout. Treat a command that calls a remote service as an external transfer. External speech requires the relevant purpose consent. HTTP word boundaries may be provider-supplied or estimated. `placeholder` is an explicitly selected demo engine.
