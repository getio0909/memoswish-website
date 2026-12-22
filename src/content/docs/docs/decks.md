---
title: "Decks and imports"
description: "Organize cards into decks, then choose an import format that keeps the content you need."
---

## Create and review a deck

Group related cards under a deck title. In the editor, put a short prompt on the front and an answer or worked example on the back. Publish a draft to make it eligible for learning within the workspace. For batches of structured notes, `material_slice` can preview drafts before you commit them.

## Import an Anki deck

1. In Anki, export your deck as an Anki Deck Package (`.apkg`) and select **Support older Anki versions**. The importer reads legacy media mappings and `.anki2` or `.anki21` collections. The file can be up to **10 MiB**.
2. In **My content → Import deck pack**, tap **Choose file** and select the `.apkg` file. A `.json` deck pack of up to 12 MiB works the same way.
3. Select **Import as drafts** to inspect the cards first, or **Import and publish** if you have permission to publish them.
4. The app opens the new deck and shows its first page of cards. Check the report for skipped audio or missing images. If the import succeeded but the cards failed to load, tap **Retry** to read that page again. Importing the file again can create another deck.

App versions before 1.1.0 have no file picker. There, encode the file as **one line** of Base64, wrap it in JSON and paste the whole object. On GNU/Linux, this command reads `deck.apkg` and writes the text to paste.

~~~sh title="Terminal"
{ printf '{"apkg_base64":"'; base64 -w 0 deck.apkg; printf '"}\n'; } > import.json
~~~

MCP clients send the same `apkg_base64` field, and the 10 MiB limit applies to the decoded file.

## Export a deck

Open the deck in **My content** and tap **Export as file**. The app saves a portable JSON deck pack and opens the system share sheet. On Linux it opens a save dialog.

## Move between servers

Use portable DeckPack export when you need the media bytes as well as the cards. Legacy DeckPack JSON carries references. Portable import restores embedded media without generating new speech. The [tool reference](../tools/) lists the import, export and status calls.
