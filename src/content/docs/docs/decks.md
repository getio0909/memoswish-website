---
title: "Decks and imports"
description: "Organize cards into decks, then choose an import format that keeps the content you need."
---

## Create and review a deck

Group related cards under a deck title. In the editor, put a short prompt on the front and an answer or worked example on the back. A draft appears in the workspace’s study feed once you add it to study. For batches of structured notes, `material_slice` can preview drafts before you commit them.

## Paste a word list

In **My content → Paste a word list**, type or paste one card per line. Put a tab, ` :: `, ` — ` or ` - ` between the front and the back, or write `Q:` and `A:` on separate lines. You can import up to 500 cards at a time. Lines without a back are skipped, and the app tells you how many. The list is read on your device and works with servers from 1.0.3 onwards.

## Import an Anki deck

1. In Anki, export your deck as an Anki Deck Package (`.apkg`) and select **Support older Anki versions**. The importer reads legacy media mappings and `.anki2` or `.anki21` collections. The file can be up to **10 MiB**.
2. In **My content → Import a deck**, tap **Choose file** and select the `.apkg` file. A `.json` deck pack of up to 12 MiB works the same way.
3. Select **Import as drafts** to inspect the cards first, or **Import and add to study** to start studying them right away.
4. The app opens the new deck and shows its first page of cards. Check the report for skipped audio or missing images. If the import succeeded but the cards failed to load, tap **Retry** to read that page again. Importing the file again can create another deck.

App versions before 1.1.0 have no file picker. There, encode the file as **one line** of Base64, wrap it in JSON and paste the whole object. On GNU/Linux, this command reads `deck.apkg` and writes the text to paste.

~~~sh title="Terminal"
{ printf '{"apkg_base64":"'; base64 -w 0 deck.apkg; printf '"}\n'; } > import.json
~~~

MCP clients send the same `apkg_base64` field, and the 10 MiB limit applies to the decoded file.

## Export a deck

Open the deck in **My content** and tap **Export as file**. The app saves a portable JSON deck pack and opens the system share sheet. On Linux it opens a save dialog.

## Delete a deck

Open the deck in **My content** and tap **Delete deck**. This permanently deletes the deck, all its cards and the review progress for those cards, so export it first if you might want it back. Deleting needs a 1.2.0 server.

## Move between servers

Use portable DeckPack export when you need the media bytes as well as the cards. Legacy DeckPack JSON carries references. Portable import restores embedded media without generating new speech. The [tool reference](../tools/) lists the import, export and status calls.
