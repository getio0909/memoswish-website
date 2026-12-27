---
title: "Decks and imports"
description: "Organize cards into decks, then choose an import format that keeps the content you need."
---

## Create and review a deck

Group related cards under a deck title. In the editor, put a short prompt on the front and an answer or worked example on the back. Turn on **Study this card** when it’s ready to come up in Study, and leave it off while you’re still working on it. **Save and next** opens an empty card right away, and **Study both ways** also makes a card with the back and front swapped. Sources and license notes sit under **Source and credit**. For batches of structured notes, `material_slice` can preview drafts before you commit them.

## Paste a word list

In **My content → Add a deck → Paste a word list**, type or paste one card per line. Put a tab, ` :: `, ` — ` or ` - ` between the front and the back, or write `Q:` and `A:` on separate lines. Since 1.5.1, a colon, a comma, an equals sign or just a space between two scripts also works, as in `apple 苹果`. Lines without a back are skipped, and the app tells you how many. More than 500 cards become several numbered decks, up to 10,000 cards in one go. Before 1.4.0, the limit was 500. The list is read on your device and works with servers from 1.0.3 onwards.

## Add a list to a deck you have

Open the deck in **My content**, tap **…** at the top and choose **Add a list of cards**. Paste the list or choose a `.csv`, `.tsv` or `.txt` file, then add it. You can also start from **Add a deck** and pick the deck under **Add to**. Cards that are already in the deck are left out, and the app says how many were added. If the connection drops partway, add the same list again and nothing is doubled.

This needs the 1.7.0 app and a 1.7.0 server.

## Find, edit and move cards

Decks with more than 10 cards have a **Search this deck** box, which looks through the text on both sides. It needs a 1.7.0 server.

To move a card, open it, tap **…** and choose **Move to another deck**. The card keeps its progress. **Earlier versions** in the same menu lists the edits you’ve made; tap **Use this version** to bring one back, then save. Both need the 1.7.0 app.

You can also start from the card itself: open it from **My space → Library**, on any tab, and tap the pencil to edit it or the card stack to open its deck.

## Import a spreadsheet

1. In your spreadsheet app, put the front in the first column and the back in the second. Text in further columns is added to the back. Save the sheet as **CSV UTF-8**.
2. In **My content → Add a deck → Import a file**, tap **Choose file** and select the `.csv`, `.tsv` or `.txt` file, up to 4 MiB. Notes that Anki exported as plain text work too.
3. Check the first cards, choose the deck’s name and language, and turn on **Study both ways** if you want each card in both directions. Then import it.

This needs the 1.4.0 app and works with servers from 1.0.3 onwards.

## Import an Anki deck

1. In Anki, export your deck as an Anki Deck Package (`.apkg`). The default options work. To bring your progress along, turn on **Include scheduling information**. The file can be up to **10 MiB** and hold up to 20,000 cards.
2. In **My content → Add a deck → Import a file**, tap **Choose file** and select the `.apkg` file. A `.json` deck pack of up to 12 MiB works the same way.
3. Choose **Keep as drafts** to look at the cards first, or start studying them right away.
4. The app opens the new deck and says how many cards came in, how many keep their Anki progress and whether anything was left out. A file with more than 500 cards becomes several decks. If the import succeeded but the cards failed to load, tap **Retry** to read that page again. Importing the file again can create another deck.

Sound isn’t imported, and neither are image occlusion cards. Suspended cards stay hidden until you bring them back. Files from a current Anki, progress and more than 500 cards need the 1.6.0 app and a 1.6.0 server. With an older server, select **Support older Anki versions** when you export.

App versions before 1.1.0 have no file picker. There, encode the file as **one line** of Base64, wrap it in JSON and paste the whole object. On GNU/Linux, this command reads `deck.apkg` and writes the text to paste.

~~~sh title="Terminal"
{ printf '{"apkg_base64":"'; base64 -w 0 deck.apkg; printf '"}\n'; } > import.json
~~~

MCP clients send the same `apkg_base64` field, and the 10 MiB limit applies to the decoded file.

## Export a deck

Open the deck in **My content**, tap **…** at the top and choose **Save as a file**. The app saves a portable JSON deck pack and opens the system share sheet. On Linux it opens a save dialog. One file holds up to 500 cards and 8 MB of pictures and sound.

**Save as a spreadsheet** in the same menu writes a `.csv` file with the front in one column and the back in the other. It opens in Excel and similar apps, has no pictures or sound in it, and can be imported again. It works for decks of any size and needs the 1.7.0 app.

## Delete a deck

Open the deck in **My content**, tap **…** at the top and choose **Delete deck**. This permanently deletes the deck, all its cards and the review progress for those cards, so export it first if you might want it back. Deleting needs a 1.2.0 server.

## Move between servers

To move everything at once, including your study progress, use [Back up or move](../connect/#move-between-servers). For a single deck, use the file export above.

Use portable DeckPack export when you need the media bytes as well as the cards. Legacy DeckPack JSON carries references. Portable import restores embedded media without generating new speech. The [tool reference](../tools/) lists the import, export and status calls.
