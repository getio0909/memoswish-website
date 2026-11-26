---
title: "Privacy and data"
description: "Understand which data belongs to a learner, a workspace or the installation operator."
---

## What the server stores

A self-hosted instance keeps cards, media, accounts and learning events under the operator's control. Feedback can include dwell time, playback, flips and starring. The server uses it to update review scheduling. The app can retain cached feed content and pending feedback; offline availability depends on what was fetched earlier.

## External providers

The built-in explanation engine works locally. For generated explanations the adapter accepts the official OpenAI HTTPS endpoint or a compatible service on loopback. When an operator configures external AI or speech, the relevant purpose consent gates external processing. Learners can withdraw that consent. Check the instance's privacy policy for its providers and retention practices.

## Export and deletion

A personal account export covers the caller's personal data. Workspace export covers shared workspace material. Credentials are excluded from user exports; use portable DeckPacks to transfer decks with media. Account closure and workspace deletion have different ownership and confirmation requirements. Old backups may predate a deletion; operators must reconcile deletion and revocation records during [restore](../backup/).

This documentation site serves static pages and local search assets. It uses no analytics.

[Third-party asset notices](../../licenses/third-party.txt)
