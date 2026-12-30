---
title: "Changelog"
description: "Community and Study updates, protocol changes, and public release notes."
---

## 1.9.2

1.9.2 lets you practice writing and saying the words you’re learning.

- **Dictation:** hear a word and write it with your finger on a whiteboard, with squares for Chinese characters. The phone reads your writing and marks the letters that are off. If it misreads you, tap **I wrote it right**. You can also type.
- **Say it aloud:** tap once and say the word. English is checked sound by sound and Mandarin by syllable and tone. The ones that were off turn red, with what they sounded like. Play the example and your own voice to compare.
- **Rounds of 10:** the words you’re most likely to forget come first, and you can repeat the ones you missed. Practice doesn’t change when cards come back.
- **All on your phone:** it works without a connection, and your handwriting and voice are never saved or sent.
- **Smaller download:** about 80 MB instead of 95. Once installed, the app takes about 50 MB more, for the parts that read and listen.

See [Write and say the words](../docs/study/#write-and-say-the-words) for the languages it can check.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.9.2` |
| Android (`com.memoswish.app`) | `versionName 1.9.2`, `versionCode 20` (Flutter `1.9.2+20`) |
| HTTP JSON protocol | `2.45.0` |

Updating the app is enough: everything new is in the app and works with servers from 1.0.3 onwards. It updates 1.0.3 and later in place. The app asks for the microphone the first time you tap to speak. The 1.9.2 server is the 1.9.1 server with a new version number, and there is no database change; see [Upgrading](../docs/upgrading/).

## 1.9.1

1.9.1 tidies up the look of the app.

- **Bottom tabs:** Study, Community and My space are small cards with an outline on all four sides, further from the study buttons. In dark mode, the open tab is brighter than the other two.
- **Backgrounds you can see:** Rose, Ocean and Forest are real desk colors behind the white cards, and your own photo shows more clearly. The default blue is called Sky.
- **No more white strip:** some phones showed one behind the gesture bar. The desk now reaches the bottom of the screen.
- **Tidy cards:** titles, cards, buttons and tabs line up on both sides, the blue lines run evenly to the bottom, and the credit sits on the last line.
- **Fixed:** deck tabs in Community have their whole outline, and answers you gave offline count on the right day when your phone’s clock runs ahead.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.9.1` |
| Android (`com.memoswish.app`) | `versionName 1.9.1`, `versionCode 19` (Flutter `1.9.1+19`) |
| HTTP JSON protocol | `2.45.0` |

For the new look, updating the app is enough. It updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. Only the last fix, counting offline answers on the right day, needs a 1.9.1 server. There is no database change; see [Upgrading](../docs/upgrading/).

## 1.9.0

1.9.0 makes studying take less of your time.

- **Cards you know come back less often:** until now, a card you turned over counted as a struggle once it had been on screen for 8 seconds, even when you knew it. A card you always remember came up about 12 times in its first year. Now it’s about 5.
- **Forgot and Got it:** two buttons on the back answer the card and move on. Swiping up still counts as remembered. Save and flip back are under **More**.
- **Only an answer counts:** turning a card over and switching decks no longer counts as remembering it.
- **Spread-out reviews:** cards you learned on one day no longer all come back on one day.
- **Six ready-made decks:** three in English and three in Chinese. When you have no cards yet, picking one is the first button in Study.
- **New cards a day counts right:** only cards you study for the first time today count, without yesterday’s leftovers on top. When today’s are done, the app says there are more tomorrow.
- **Cards you keep forgetting:** after 5 lapses, the back suggests rewriting the card and links to the editor.
- **Quieter reminders:** the daily reminder skips days when nothing is waiting.
- **A demo in your language**, with a way to sign in or connect at the end.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.9.0` |
| Android (`com.memoswish.app`) | `versionName 1.9.0`, `versionCode 18` (Flutter `1.9.0+18`) |
| HTTP JSON protocol | `2.45.0` |

Update both the server and the app. The schedule, the ready-made decks and the new-card count are in the server, and older apps get them too. The app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. There is no database change; see [Upgrading](../docs/upgrading/).

## 1.8.0

1.8.0 has a new look: the whole app is drawn as a box of index cards.

- **Index cards everywhere:** white cards on a blue desk, with the title above a red line and blue rules in the empty space. Titles, deck names, prompts and buttons are handwritten, in English and Chinese. In dark mode the desk and cards are navy.
- **Cards that move like cards:** they turn over, slide off the pile and come back, and a saved card gets a red ribbon. None of this plays when your phone is set to reduce motion.
- **Study:** the deck’s name is the title. Tap it to change decks, and see how many cards are left underneath.
- **Community:** each deck looks like a divider in a card box, with its language on the tab and its author on the card.
- **Settings:** the icons and stacked panels are gone, and there’s a new page with the open-source licenses.
- **Fixed:** the Library shows your cards at once, the card behind a panel stays where it is, and the bottom tabs keep one letter size when your phone’s text is large.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.8.0` |
| Android (`com.memoswish.app`) | `versionName 1.8.0`, `versionCode 17` (Flutter `1.8.0+17`) |
| HTTP JSON protocol | `2.44.0` |

Everything new is in the app, so updating the app is enough. It updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. The download is larger because it includes the handwriting font, LXGW WenKai Lite. The 1.8.0 server does the same as 1.7.0 and has no database change; see [Upgrading](../docs/upgrading/).

## 1.7.0

1.7.0 makes your cards easier to look after.

- **Add a list to a deck you have:** paste it or choose a file, and cards that are already in the deck are left out.
- **Find and tidy cards:** search in a deck, move a card to another deck with its progress, bring back an earlier version, and edit a card right from the Library or your study history.
- **Save as a spreadsheet:** a deck becomes a `.csv` file that you can open, change and import again.
- **New cards:** they take turns between decks instead of waiting for one to run out, and the two cards of **Study both ways** rarely start on the same day.
- **Days start at 4 am** for new cards, your streak and study activity, as they already did for reviews.
- **Deleting your account:** the app says what will be deleted and offers a backup first.
- **Fixed:** Study no longer stays on “Preparing your cards…” after you restore a backup or open your own deck from the community.
- **Integrations:** the HTTP API adds `POST /v1/content/decks/{id}/cards`, and `GET /v1/decks/{id}/cards` accepts `query`.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.7.0` |
| Android (`com.memoswish.app`) | `versionName 1.7.0`, `versionCode 16` (Flutter `1.7.0+16`) |
| HTTP JSON protocol | `2.44.0` |

The Android app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. Adding to a deck, searching in it, the mix of new cards and the 4 am day need a 1.7.0 server. 1.7.0 has no database change, so a server upgraded from 1.3.0 or later can go back; see [Upgrading](../docs/upgrading/).

## 1.6.0

1.6.0 makes it easier to bring your cards over from Anki, to come back after a break, and to start.

- **Anki decks:** choose the `.apkg` file as a current Anki exports it. Your progress comes along, files with more than 500 cards become several decks, and the app says what was left out or why a file can’t be read.
- **Catching up:** when 60 or more cards are waiting, Study offers a daily number of reviews. Cards you remember best come first, new cards wait, and you can take another share at any time.
- **First steps:** Study explains how it works on your first card, and offers a daily number of new cards when a deck is large.
- **Decks from another device** show up when you open the deck list, without restarting the app.
- **Integrations:** the HTTP API adds `review_limit` to `GET /v1/feed?mode=study` and `part` to Anki imports.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.6.0` |
| Android (`com.memoswish.app`) | `versionName 1.6.0`, `versionCode 15` (Flutter `1.6.0+15`) |
| HTTP JSON protocol | `2.43.0` |

The Android app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. The new study and Anki features need a 1.6.0 server. 1.6.0 has no database change, so a server upgraded from 1.3.0 or later can go back; see [Upgrading](../docs/upgrading/).

## 1.5.1

1.5.1 fixes the problems found after 1.5.0. Everyone should update the app.

- **Answers are no longer lost:** Study keeps recording when headphones are pulled out or another app takes the sound. Cards without speech or music no longer stop what you’re listening to.
- **Accounts are no longer locked:** the app doesn’t offer to leave or delete the only workspace you have to yourself. If that already happened, the cards and study records in that workspace are gone. To use the same email again, sign in, delete the account and sign up. This makes a new, empty account and brings nothing back. Read [Before you delete your account](../docs/privacy/#before-you-delete-your-account) first.
- **Two devices:** cards you finished on another device don’t show up again when you come back after ten minutes or more.
- **Sign-in and passwords:** an expired sign-in opens the sign-in form of the same server. **Forgot password** says whether the server can send email, and that only a verified email gets a code.
- **Adding decks:** a pasted word list can use “apple 苹果”, “banana: 香蕉” and other common forms. Trying again after a dropped connection no longer makes a second copy, and a new deck shows its name in Study.
- **Integrations:** the server announces `password-email-v1` when it can send email.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.5.1` |
| Android (`com.memoswish.app`) | `versionName 1.5.1`, `versionCode 14` (Flutter `1.5.1+14`) |
| HTTP JSON protocol | `2.42.0` |

The Android app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. 1.5.1 has no database change, so a server upgraded from 1.3.0 or later can go back; see [Upgrading](../docs/upgrading/).

## 1.5.0

1.5.0 is about ease of use. Every screen follows one standard, settings use everyday words, and publishing a deck works from start to finish.

- **Publish a deck:** a full page with three clear steps. Cards you wrote yourself need no source, a missing field is named right where it belongs, and publishing again updates the deck you already shared. **Shared decks** lists everything you’ve made public.
- **Settings:** grouped by Study, Sound, Appearance, Community, and Account and data. Each row shows its current value, and changes are saved right away. Technical things sit under **Advanced**. Every option is still there, and your choices are kept.
- **Text boxes:** the name of a box stays above it and never moves. Mistakes are explained right under the box.
- **My content:** one page for one thing, a single **Add a deck** button, and a warning before you lose anything you typed.
- **Library, Community and Study:** the same search box, the same **…** menus and the same buttons everywhere.
- **Your place is kept:** the app no longer closes the page you’re on every 15 minutes while it renews your sign-in, and what you typed stays.
- **On smaller phones:** tapping the search box in Community no longer closes the keyboard at once.
- **Without a connection:** pages say that the server can’t be reached and offer a retry, instead of saying there is nothing there.
- **Integrations:** the HTTP API adds `GET /v1/community/published`.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.5.0` |
| Android (`com.memoswish.app`) | `versionName 1.5.0`, `versionCode 13` (Flutter `1.5.0+13`) |
| HTTP JSON protocol | `2.41.0` |

The Android app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. 1.5.0 has no database change, so a server upgraded from 1.3.0 or 1.4.0 can go back; see [Upgrading](../docs/upgrading/).

## 1.4.0

1.4.0 is ready to study with as soon as it’s installed. Signing up is shorter, today’s cards work without a connection, and you can move your decks and study progress between servers.

- **Sign-up:** email, password, your name and two ticks. The server’s web pages now look like the app and follow your language and dark mode.
- **Without a connection:** the phone saves up to 50 cards you’re about to study, with their pictures and sound.
- **Done for today:** everything due today is ready from 4 am, and nothing else turns up until the next day.
- **Fairer answers:** speech that repeats by itself, long reading, looking back and leaving a card early no longer distort your schedule. The target recall suggestion is gone, because its calculation wasn’t sound. The setting stays.
- **Back up or move:** save all your decks and study progress in one file and restore it on another server.
- **Daily reminder:** once a day at a time you choose, on Android, off by default.
- **Cards:** a simpler editor, **Save and add another**, **Study both ways**, and import from a spreadsheet or an Anki text file.
- **Community:** popular or newest decks first, and a Share button. Shared pages hide the answers until you tap.
- **Library:** search is much faster and ignores upper and lower case.
- **Many people at once:** a rush of sign-ups waits briefly instead of failing, and an open server without storage limits says so in its log.
- **App updates:** the app tells you when your server already runs a newer release.
- **Integrations:** the HTTP API adds `GET` and `POST /v1/learning/decks/{deck_id}/progress`, `sort` on `GET /v1/community/decks` and `utc_offset_minutes` on the feed, statistics and study list.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.4.0` |
| Android (`com.memoswish.app`) | `versionName 1.4.0`, `versionCode 12` (Flutter `1.4.0+12`) |
| HTTP JSON protocol | `2.40.0` |

The Android app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. 1.4.0 has no database change, so a server upgraded from 1.3.0 can go back; see [Upgrading](../docs/upgrading/).

## 1.3.0

In 1.3.0, studying has an end, community cards have their own place, and the app has a new icon and a new look. The server upgrade changes the database, so back up first.

- **Only your own cards:** Study shows your cards and the decks you’ve added. Swipe through community cards on the Community page instead, where nothing counts as a review.
- **You can finish:** due cards come first, then today’s new cards. Then you see today’s reviews, your streak and when your next review is due. **Keep practising** goes on with cards that aren’t due yet.
- **Forgotten cards:** a card you mark **Forgot** comes back after about 10 minutes, or sooner if nothing else is left.
- **Quick swipes on new cards:** the first quick swipe past a card you’ve never studied no longer counts as knowing it. The card comes back the next day.
- **Undo:** **Undo last answer** takes you back to the previous card for a few seconds after you swipe on.
- **Decks:** leave a deck out of **All decks** without losing its progress, and put it back at any time.
- **Community:** add up to 20 decks at once. The list stays where it is when you add or hide something.
- **Look:** a new icon, colors and layout for Study, statistics, My space and Settings. Dragging a card shows which one you’ll land on.
- **Due counts:** they match the cards you’ll actually review. Reviews are also scheduled correctly when the phone’s clock runs fast.
- **Integrations:** the HTTP API adds `mode=study`, `mode=practice` and `mode=discover` on `GET /v1/feed`, `GET /v1/learning/decks` and `POST /v1/learning/decks/{deck_id}/control`.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.3.0` |
| Android (`com.memoswish.app`) | `versionName 1.3.0`, `versionCode 11` (Flutter `1.3.0+11`) |
| HTTP JSON protocol | `2.39.0` |

The Android app updates 1.0.3 and later in place and works with servers from 1.0.3 onwards. Older servers can’t open a database that 1.3.0 has upgraded; see [Upgrading](../docs/upgrading/).

## 1.2.0

1.2.0 lets you say when you’ve forgotten a card, limit new cards per day and follow your study activity. The server upgrade changes the database, so back up first.

- **Forgot:** tap **Forgot** on the back of a card and it comes back soon. You can undo it before you leave the card.
- **Holding a card:** opening the key points now counts as a hard recall instead of a forgotten one, so the card comes back later than it used to.
- **Study schedule:** set **New cards a day**, and see a suggested target recall based on your own reviews.
- **Study activity:** **Study statistics and favorites** shows your streak, recent reviews and the cards due in the next week.
- **Decks:** paste a word list to create a deck, or delete a whole deck.
- **AI:** more examples and sentence checks also work through the study server when its AI is enabled and you’ve agreed to it.
- **Names and wording:** history and hidden lists show names instead of internal IDs. Cards are “added to study”, and “publish” is only used for the community.
- **Product name:** the app is now called Memoswish in Chinese too, including under its icon on the home screen.
- **Sign-in:** people signing in at once on a shared network wait briefly instead of being refused, and someone guessing your password can’t lock you out of a network you’ve used before.
- **Integrations:** MCP `learning_stats` accepts a `deck_id`. The HTTP API adds `GET /v1/stats/activity` and `DELETE /v1/decks/{deck_id}`.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.2.0` |
| Android (`com.memoswish.app`) | `versionName 1.2.0`, `versionCode 10` (Flutter `1.2.0+10`) |
| HTTP JSON protocol | `2.37.0` |

The Android app updates 1.0.3, 1.0.4 and 1.1.0 in place and works with servers from 1.0.3 onwards. Older servers can’t open a database that 1.2.0 has upgraded; see [Upgrading](../docs/upgrading/).

## 1.1.0

1.1.0 adds deck file import and export, community controls and a usage page. The protocol and data formats are unchanged.

- **Deck files:** choose an `.apkg` or `.json` file to import a deck, or export a deck as a JSON file through the system share sheet. Pasting text still works.
- **Community controls:** **Settings → Manage account** lists the decks you have hidden and the authors you have blocked, so you can undo either. Publishers can discard a pending proposal, unpublish a deck and read the reports learners file on their cards.
- **Editing:** you can delete a card in the editor, and **Next page** in the card list adds cards below the ones already shown.
- **Usage:** **Settings → Manage account → Usage this month** shows how much of the workspace’s monthly limits you have used.
- **Explanations:** retrying a paid explanation reuses the same request, so it is not charged twice. **Check again** fetches a result that was not ready.
- **Self-hosting:** when the API and worker run separately, external explanations now work. HTTP speech engines accept an optional voice allowlist in `tts.http[].voices`. MCP resource reads count toward the rate limit and `mcp_calls` usage.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.1.0` |
| Android (`com.memoswish.app`) | `versionName 1.1.0`, `versionCode 9` (Flutter `1.1.0+9`) |
| HTTP JSON protocol | `2.36.0` |

The Android app updates 1.0.3 and 1.0.4 in place and works with servers from 1.0.3 onwards. A 1.0.3 or 1.0.4 server upgrades without data migration; see [Upgrading](../docs/upgrading/).

## 1.0.4

1.0.4 is a maintenance release on the 1.0 line. It fixes registration and session problems and keeps the protocol and data formats unchanged.

- Registering with an email that is already in use now says the sign-in ID is taken, instead of showing a generic server error. Rate limits, refusals and outages each get their own message.
- The web sign-up form stays valid for an hour and is renewed each time it is shown, so reading the terms first no longer expires it.
- New sign-in IDs need one @ with text on both sides and no spaces. Display and workspace names are limited to 100 characters without control characters, and a blank workspace name uses the display name.
- After its cutoff, the legacy registration endpoint refuses the request before it creates an account that could not sign in.
- The session refresh limit is counted per client, so one client can no longer use up the shared budget and make every user's refresh fail.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.0.4` |
| Android (`com.memoswish.app`) | `versionName 1.0.4`, `versionCode 8` (Flutter `1.0.4+8`) |
| HTTP JSON protocol | `2.36.0` |

The Android app updates 1.0.3 in place. A 1.0.3 server upgrades without data migration; see [Upgrading](../docs/upgrading/).

## 1.0.3

1.0.3 is the first stable release. After the 1.0.0 tags were cut, RUSTSEC-2026-0665 through RUSTSEC-2026-0669 were published against the locked mail library, `lettre 0.11.24`. When the 1.0.1 candidate was tried on another phone, the first-run, sign-in and registration screens were misaligned at other screen sizes and font scales. After 1.0.2 passed its checks, the maintainer chose to publish the same source as 1.0.3. None of 1.0.0, 1.0.1 or 1.0.2 was published.

Version 1.0.3 ships `lettre 0.11.26` and replaces the yanked versions of `ecdsa` and `serde`. The first-run screens were also reworked. When you are signed out, Community cards use the same Join, Flip and More bar as the study feed, and community decks in your interface language come first. The sign-in and registration forms stay aligned across screen sizes and font scales. Before sending, the app checks your email, password length and display name on the device, and it explains what went wrong.

Memoswish is an Apache-2.0 card learning app with a public community and a self-hosted server. The signed community Android app opens the public instance by default, and you can also connect it to your own server.

| Component | Version |
| --- | --- |
| Server (`memoswishd`) | `1.0.3` |
| Android (`com.memoswish.app`) | `versionName 1.0.3`, `versionCode 7` (Flutter `1.0.3+7`) |
| HTTP JSON protocol | `2.36.0` |

See the [App Releases](https://github.com/getio0909/memoswish-app/releases/latest) and [Server Releases](https://github.com/getio0909/memoswish-server/releases/latest) pages for the release date and checksums.

### Study and the app

- The interface follows the system language by default, and you can switch to Chinese or English manually. Community, My, Settings and deck previews are more compact. You can set the card text size in Learning preferences.
- In portrait mode, both card faces share the Favorite, Flip and More controls at the bottom. The back shows the title and reading progress, with the full answer in one scroll area and attribution at the end. The thin scrollbar hides when you stop scrolling. Study supports light flicks and remembers the face and reading position of cards still loaded in the feed.
- At launch, the public instance uses deck recordings and device text-to-speech for pronunciation, with ElevenLabs disabled. Self-hosting operators can enable ElevenLabs for approved public content, subject to learner consent and character limits.
- The optional AI assistant can explain a card, give more examples or check a sentence, using an OpenAI-compatible provider that you configure on your phone. It is off by default, and the API key stays in the device’s secure storage.

See the [Study guide](../docs/study/) and [privacy guide](../docs/privacy/).

### Community and sign-up

- Browse, search and try decks as a guest. Signed-in learners can see community cards in the mixed Study feed. New recommendations prefer the app’s current language.
- You can report a specific card in a published version, check for overlap before joining, and preview individual card changes before updating an existing copy. Matching cards keep their review history.
- When a hosted instance opens registration, you can sign up on the web or in the app. You confirm the current privacy notice, the terms, and that you are an adult in a supported region. The server saves these confirmations and your account in a single transaction.

See the [Community guide](../community/).

### Downloads and upgrades

The 1.0.3 release scope covers the signed Android APK and the Linux x86_64 server tarball (Tier 1), with SQLite or PostgreSQL and local assets for single-instance deployments. The Linux aarch64 tarball and GHCR images for `linux/amd64` and `linux/arm64` have best-effort Tier 2 support. See [downloads and verification](../download/).

Before upgrading from rc.1, stop all writers, take a cold backup with the matching RC tools, and keep your original keys, configuration and binary. Verify the upgrade on an isolated restore before switching your live installation. On Android, sync pending study feedback before replacing an earlier app. An in-place update requires the same package ID and signer and a higher version code. See [server upgrades](../docs/upgrading/) and [Android updates](../docs/android/).

### Known limits

Anki import supports a subset of legacy formats, templates and media. Speech batches can partially succeed. Drafts on different devices do not merge automatically. Account exports are assembled in memory without a consistent snapshot across SQL and media. PostgreSQL restore publishes SQL and files in separate steps.

### HTTP JSON protocol

| Version | Change |
| --- | --- |
| `2.42.0` | The server announces `password-email-v1` when it can send password emails, so an app can say so before sign-in. |
| `2.41.0` | Adds `GET /v1/community/published`, which lists the decks you’ve made public and where each comes from in your workspace. The server announces it as `published-decks-v1`. |
| `2.40.0` | Adds `utc_offset_minutes` for reviews by study day, saving and restoring study progress per deck (`study-progress-v1`), and `sort` for the community deck list. New answer rules apply to cards handed out by a 2.40 server. |
| `2.39.0` | `mode=study` returns an empty page once due and new cards are done, brings forgotten cards back after about 10 minutes and reports progress. `mode=practice` covers cards that aren’t due yet. Review times are corrected when the phone’s clock runs fast. |
| `2.38.0` | Adds the study list, `mode=study` for the learner’s own cards with due cards first, and `mode=discover` for browsing community cards without reviews. |
| `2.37.0` | Feedback can mark a card as not remembered, and holding a card counts as hard. Learner preferences add a daily new-card limit and a suggested target. Study activity, deck deletion, examples and sentence checks are available over HTTP. |
| `2.36.0` | The guest community feed accepts the interface language and lists decks in that language first. |
| `2.35.0` | Adds optional consent details to password registration. In hosted mode the account and required confirmations are committed together. |
| `2.34.0` | The signed-in mixed Study feed accepts an optional preferred language for community previews. |
| `2.33.0` | Adds server pronunciation capabilities, visible-card references, cached audio delivery and character-limit errors. |
| `2.31.0` | Titles and text or quote blocks can reference pronunciation recordings that travel with portable media and community versions. |
| `2.30.0` | Titles and text or quote blocks can carry pronunciation language tags through public and portable formats. |
| `2.29.0` | Adds card-level update previews, update confirmation tokens and an overlap check before joining a deck. |
| `2.28.0` | Reports can identify a specific card in a published deck version. Publishers can retrieve open reports with the original card snapshot. |
| `2.27.0` | Community concept search returns match evidence and accepts rate-limited guest queries. Publishers can select which card tags to include. |
| `2.26.0` | Look up and update workspace copies in place. DeckPack can carry attribution by version. |
| `2.25.0` | Copy attribution can include a source URL. |
| `2.24.0` | DeckPack and portable packs can retain the community version and attribution at deck level, including for empty decks. |
| `2.23.0` | Adds public community snapshots, versioned sharing, guest and mixed feeds, and an account feed preference. Durable speech receipts can report when workspace media storage is over quota. |

## 1.0.0-rc.1 (2026-11-28)

The [first public server RC](https://github.com/getio0909/memoswish-server/releases/tag/v1.0.0-rc.1) includes the two Linux archives, SBOM, checksums and provenance. The container index is pinned in the [previous RC section](../download/#previous-server-release-candidate).

## Source history

- [Project commits](https://github.com/getio0909/memoswish/commits/main/) cover the server, app and user docs.
- [Website commits](https://github.com/getio0909/memoswish-website/commits/main/) cover this site and its translations.
