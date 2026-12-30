---
title: "Privacy and data"
description: "Learn which data belongs to a learner, a workspace or the installation operator."
---

## What the server stores

A self-hosted instance keeps cards, media, accounts and learning events under the operator's control. Feedback can include dwell time, playback, flips and starring, and the server uses it to update review scheduling. The app can retain cached feed content and pending feedback. Offline availability depends on what was fetched earlier.

## Hosted registration

When a hosted instance opens registration, you can sign up in a browser or in the app. Read the current privacy notice, accept the terms, and confirm you are an adult in a supported region. The server saves all three confirmations and the account in one transaction. Optional uses such as external speech have their own consent settings.

## External providers

Card explanations can use a built-in engine on the server. An operator can configure a shared model and provider credential for generated explanations through the official OpenAI HTTPS endpoint or a compatible loopback service. External requests require the learner’s current external AI consent, a permitted role and a valid budget. The server accounts for spending against monthly workspace, deployment and provider-account limits. Without a valid budget, it uses the local explanation engine. The public community setup calls for local explanations.

### Phone-direct AI

**Use your own AI** is off by default. If you enable it and consent, your phone sends the relevant card text and your input directly to the OpenAI-compatible provider you configured. The API key stays in your device’s secure storage. The provider’s privacy and billing terms apply to those requests. In **Settings → Advanced → Use your own AI**, you can withdraw consent to turn it off. You can also delete the key and settings from the device.

### Handwriting and voice

**Write and say** checks your handwriting and pronunciation on the phone, with models that come with the app. Nothing you write or say there is saved, uploaded or used for anything else. The app asks for the microphone the first time you tap to speak, listens only until you finish the word, and stops when you leave the page. If you say no, dictation still works. The spoken example follows the same rules as [other pronunciation](../study/#hear-a-word-or-sentence).

### Server speech

ElevenLabs is disabled on the public instance at launch. Self-hosting operators can enable ElevenLabs for pronunciation of approved public card content. New synthesis requires the learner’s separate external-speech consent and is subject to a monthly character cap for the instance and a daily cap per account. Check your instance’s privacy notice for its providers and retention practices.

## Change an optional purpose

Open **Settings → Privacy**. Turn off the switch for the purpose you want to withdraw, then wait for server confirmation. External AI, speech and diagnostics have separate choices, and diagnostic reports are optional. A confirmed withdrawal blocks new transfers for that purpose. A request already sent to a provider cannot be recalled. The server checks consent again before publishing a result, and it may retain billing and cleanup records.

## Export or delete data

In **Settings → Account**, choose the action that matches the data you need.

- **Download my data** saves your personal data to app documents. Use system sharing to keep a copy. **Download the workspace’s cards** covers shared content. Credentials are excluded. For cards with media bytes, use a [portable DeckPack](../decks/).
- **Leave workspace** removes your membership and personal learning data there. An owner can **Delete workspace** to remove its shared materials for everyone. **Delete account** removes your personal data from every workspace on this server, not only the open one. It can’t be undone, so read [Before you delete your account](#before-you-delete-your-account) first.
- When an erasure is accepted, check its status. Asset removal and provider cleanup can still be pending. Older backups follow the operator’s retention schedule.

### Before you delete your account

:::caution[Signing up again doesn’t bring anything back]
If you sign up again with the same email, you get a new, empty account. Your cards and study records don’t come back.
:::

**Delete account** removes the following from this server:

- your sign-in, your settings, and your study records and favorites in every workspace you belong to
- all cards, pictures and sound in workspaces that only you use
- the decks you shared, which leave the community. Copies that other people already added stay with them.

In a workspace you share with others, the cards stay for them. If you’re its only owner, the app asks you to delete that workspace first, which removes its cards for everyone.

Save what you want to keep before you delete:

1. Tap **Back up first** when the app asks you to confirm, or open **Settings → Back up or move**, and save a backup. It holds your decks and what you know about each card, and you can restore it in a new account. It covers only the open workspace, so save one in each workspace you use. Your streak and daily history aren’t included. See [what a backup holds](../connect/#move-between-servers).
2. In **Settings → Account**, choose **Download my data** for a record of your account details and study history. This file has no cards in it, and the app can’t restore it.
3. If you’re not sure, ask the person who runs your server before you delete anything. The app can’t undo a deletion, and a server backup restores the whole installation, not one account.

### Exports and server backups

Account and workspace exports are built in memory and have no single snapshot across SQL and media. For disaster recovery, use a [cold backup](../backup/). Operators should publish their actual providers and retention periods using the [notice template](https://github.com/getio0909/memoswish/blob/main/docs/privacy/privacy-policy-template.md) and [retention policy](https://github.com/getio0909/memoswish/blob/main/docs/privacy/retention-policy.md). Replay deletion and withdrawal records before reopening a [restored installation](https://github.com/getio0909/memoswish/blob/main/docs/privacy/recovery-runbook.md).

This documentation site serves static pages and local search assets. It uses no analytics.

[Third-party asset notices](../../licenses/third-party.txt)
