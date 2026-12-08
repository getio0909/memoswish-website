---
title: "MCP tool reference"
description: "Tools from the development server catalog, with the required top-level inputs for each call."
---

## Read the catalog

Names come from the server's [tool definitions](https://github.com/getio0909/memoswish/blob/main/server/crates/memoswish-mcp/src/tools.rs). Request `tools/list` from the running server for the full input schemas, including optional fields, nested objects and valid combinations. A dash means no top-level field is unconditionally required. Calls still require the appropriate permissions.

## Tools and inputs

<div class="doc-table" tabindex="0" role="region" aria-label="Scrollable reference table">

| Tool | Operation | Required fields |
| --- | --- | --- |
| `card_save` | Save private card | `card` |
| `card_publish` | Publish or withdraw private card | `card_id`, `expected_revision`, `publish` |
| `card_report` | Report a revision | `card_id`, `observed_revision`, `text` |
| `community_publish_propose` | Propose a public deck snapshot for approval | `target`, `source_deck_id`, `source_deck_revision`, `cards`, `title`, `description`, `tags`, `language`, `pseudonym`, `credits`, `sources`, `rights_statement`, `modification_note` |
| `community_publication_status` | Read the status of your proposal | `proposal_id` |
| `community_owner_card_reports` | List open card reports on your published decks | — |
| `deck_list` | List decks | — |
| `deck_create` | Create deck | `title`, `language` |
| `deck_delete` | Delete deck | `deck_id` |
| `card_list` | List cards | — |
| `card_get` | Get card | `card_id` |
| `card_upsert` | Create or update cards | `cards` |
| `card_delete` | Delete card | `card_id` |
| `material_slice` | Slice learning material | `deck_id`, `text` |
| `tts_engines` | List TTS engines | — |
| `tts_submit` | Submit a durable speech synthesis job | `request_id`, `card_ids` |
| `tts_submission_status` | Read speech synthesis receipts | `request_id` |
| `tts_synthesize` | Synthesize speech | `card_ids` |
| `bgm_list` | List BGM | — |
| `bgm_match` | Match BGM | — |
| `bgm_assign` | Assign BGM | `assignment` |
| `bgm_generate` | Generate BGM | `title` |
| `bgm_clip` | Clip BGM frames | `request_id`, `track_id`, `start_frame`, `end_frame` |
| `bgm_upload` | Upload BGM | `title`, `energy`, `bpm`, `audio_base64`, `license` |
| `feed_preview` | Preview feed | — |
| `learning_stats` | Learning stats | — |
| `explanation_reconcile` | Reconcile explanation | `request_id`, `evidence` |
| `explanation_lookup` | Explanation disposition | `request_id` |
| `card_explain` | Explain card | `card_id` |
| `deck_export_portable` | Export portable deck | `deck_id` |
| `deck_import_portable` | Import portable deck | `pack` |
| `deck_export` | Export deck pack | `deck_id` |
| `deck_import_apkg` | Import legacy Anki package | `apkg_base64` |
| `deck_import_status` | Import disposition | `request_id` |
| `deck_import` | Import deck pack | `pack` |

</div>

## Handling results

Check the tool result's `isError` flag as well as transport status. For durable imports and speech submissions, use the corresponding status tool to look up the existing request before repeating work.
