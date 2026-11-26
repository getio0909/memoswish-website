---
title: "Decks and imports"
description: "Organize cards into decks, then choose an import format that preserves the content you need."
---

## Create and review a deck

Group related cards under a deck title. Use the editor for a short prompt on the front and an answer or worked example on the back. Publish a draft to make it eligible for learning within the workspace. For batches of structured notes, `material_slice` can preview drafts before you commit them.

## Bring an Anki deck

Export a legacy-compatible `.apkg` using Anki's **Support older Anki versions** option. The importer reads legacy media mappings and collections in `.anki2` or `.anki21` format. It creates a new deck and reports warnings for omitted audio or missing images. Check the result before reviewing. The MCP upload limit is 10 MiB decoded.

## Move between servers

Use portable DeckPack export when you need the media bytes as well as the cards. Legacy DeckPack JSON carries references. Portable import restores embedded media without generating new speech. The [tool reference](../tools/) lists the import, export and status calls.
