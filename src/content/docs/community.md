---
title: "Community"
description: "Find and try community decks, or take part in the Memoswish project."
---

## Browse the public community

The signed community Android app opens the public instance by default. You can browse the public feed and search as a guest. To join, follow or publish a deck, sign in or [sign up](https://www.nextarete.com/memoswish/signup). When the hosted instance opens registration, you can create an account on the web or in the app. Signing up asks you to acknowledge the privacy notice, accept the terms of service and confirm that you’re an adult in a supported region. These confirmations are saved with your account. You can also [connect to your own server](../docs/connect/).

## See community cards in Study

Once you sign in, community previews can appear between your own cards in Study. They use the same layout and let you join a deck, keep studying a deck you’ve joined or update your copy. New recommendations show decks in your current app language first. Other public decks available to you can appear too.

To hide community previews, open **My space → Settings → Learning preferences** and turn on **Only my own knowledge**. This setting is saved to your account. You can [authorize an MCP client](../docs/mcp/) for your own workspace.

## Search and try a deck

In **Community**, search for a command such as `git log`, a topic or text from a card, including text from an answer. Results can show how many cards matched, along with snippets of the matching text or code. Search works before you sign in.

Open a deck and check the outcome line to see what you’ll learn. **Try 3 cards** shows up to three samples. Swipe across them or use Previous and Next, and tap to flip. Trying the samples leaves your learning progress unchanged, even if you join afterward. Open **Source & licence** for the full description, source, credit and version notes. **More** holds actions such as following the deck, copying its link and reporting the version.

On a server that supports card reports, open the card’s menu and choose **Report a problem with this card**. Sign in to submit the report. It refers to that exact card in the published deck version you saw. If you add a note, it goes to the instance moderators.

## Join a deck or update your copy

**Start learning** adds a private copy to your workspace. Before joining, the app can warn you if you already have a copy from the same source or a deck with substantial overlap. The check only compares decks that belong to your account in the workspace you selected. You can open an existing deck, cancel or choose **Join anyway**.

When the publisher releases a new version, a workspace owner can use **Update** on a supported server to update the existing copy and keep review history. Before confirming, review which cards will be added, edited, archived or kept as they are. For edited cards, the preview shows before-and-after text or code and changes to language or tags. Archived cards leave Study and keep their history. Eligible admins and editors can add the new version as a separate copy.

## Undo a hidden deck or blocked author

Open **My space → Settings → Manage account → Hidden decks and blocked authors** to show a deck again or unblock an author. The list shows IDs, because the server doesn’t send the titles of hidden decks.

If you published a deck, you can unpublish it from the deck’s **More** menu. New learners can no longer find or add it.

## Community decks

The public instance's decks include 20 English vocabulary decks and 3 English sentence-pattern decks, plus 10 HSK 1 decks with recorded pronunciation.

**Linux 速记** covers common Linux commands. The files and directories material includes recognising file types, listing directories and finding files. For example, `find . -type f` lists regular files below the current directory.

## Contribute

Memoswish is developed continuously as one Apache-2.0 open-source product with no commercial edition. The [full Memoswish repository](https://github.com/getio0909/memoswish) contains the server, the Flutter app, and the user docs. The [server mirror](https://github.com/getio0909/memoswish-server) and [app mirror](https://github.com/getio0909/memoswish-app) are read-only mirrors synced from the main repository. Open ordinary product issues and discussions in the main repository. Until the single public-upstream cutover (OPEN7), all code changes land through the single writable upstream and are synced out—do not open direct pull requests on the public code repositories before cutover. Contributions are accepted under Apache-2.0 (section 5, inbound equals outbound), with voluntary DCO sign-off and no CLA.

Please follow the [project contributing guide](https://github.com/getio0909/memoswish/blob/main/CONTRIBUTING.md) and the [code of conduct](https://github.com/getio0909/memoswish/blob/main/CODE_OF_CONDUCT.md). For changes to website text, translations or navigation, website-only pull requests are welcome—see the [website contributing guide](https://github.com/getio0909/memoswish-website/blob/main/CONTRIBUTING.md).

## Report an issue

- Use [project issues](https://github.com/getio0909/memoswish/issues) for bugs and feature requests affecting the server, app, and project docs. Include the version and the steps to reproduce the problem.
- Use [project discussions](https://github.com/getio0909/memoswish/discussions) for general questions, feedback, and design proposals.
- Use [website issues](https://github.com/getio0909/memoswish-website/issues) (or open a website-only pull request) for problems with this site. Include the URL of the affected page.

## Report a vulnerability privately

Use the private report form for the affected repository. Include the affected version or commit and the impact. Keep vulnerability details and credentials out of public issues.

| Repository | Private report | Policy |
| --- | --- | --- |
| memoswish | [Report privately](https://github.com/getio0909/memoswish/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish/blob/main/SECURITY.md) |
| memoswish-server | [Report privately](https://github.com/getio0909/memoswish-server/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish-server/blob/main/SECURITY.md) |
| memoswish-app | [Report privately](https://github.com/getio0909/memoswish-app/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish-app/blob/main/SECURITY.md) |
| memoswish-website | [Report privately](https://github.com/getio0909/memoswish-website/security/advisories/new) | [SECURITY.md](https://github.com/getio0909/memoswish-website/blob/main/SECURITY.md) |

The public project account `getio0909` handles reports and maintains the latest `1.x` release on a best-effort basis.
