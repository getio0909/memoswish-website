---
title: "Decks and imports"
description: "Organize cards into decks, then choose an import format that preserves the content you need."
---

## Create and review a deck

Group related cards under a deck title. Use the editor for a short prompt on the front and an answer or worked example on the back. Publish a draft to make it eligible for learning within the workspace. For batches of structured notes, `material_slice` can preview drafts before you commit them.

## Import an Anki deck

1. In Anki, export your deck as an Anki Deck Package (`.apkg`) and select **Support older Anki versions**. The importer reads legacy media mappings and `.anki2` or `.anki21` collections. The original APKG limit is **10 MiB**, before Base64 encoding; the decoded MCP limit is the same.
2. Encode the file as **one line** of Base64 and wrap it in JSON. On GNU/Linux the following command reads `deck.apkg` and writes the text to paste.

~~~sh title="Terminal"
{ printf '{"apkg_base64":"'; base64 -w 0 deck.apkg; printf '"}\n'; } > import.json
~~~

3. In **My content → Import content pack**, paste the entire `{"apkg_base64":"…"}` object from `import.json`. Select **Import as drafts** to inspect the cards first, or **Import and publish** if you have permission to publish them.
4. The app opens the new deck and displays its first page of cards. Check the report for skipped audio or missing images. If the import succeeded but the cards failed to load, tap **Retry** to read that page again. Importing the file again can create another deck.

## Move between servers

Use portable DeckPack export when you need the media bytes as well as the cards. Legacy DeckPack JSON carries references. Portable import restores embedded media without generating new speech. The [tool reference](../tools/) lists the import, export and status calls.
