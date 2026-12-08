---
title: "MCP 工具参考"
description: "开发版服务端目录中的工具，以及调用时需要提供的顶层参数。"
---

## 查阅目录

名称来自服务端的[工具定义](https://github.com/getio0909/memoswish/blob/main/server/crates/memoswish-mcp/src/tools.rs)。向正在运行的服务请求 `tools/list` 可以获得完整输入模式，含可选字段、嵌套对象和允许的组合。横线表示没有无条件必填的顶层字段。调用仍需相应权限。

## 工具与参数

<div class="doc-table" tabindex="0" role="region" aria-label="可滚动的参考表">

| 工具 | 用途 | 必填字段 |
| --- | --- | --- |
| `card_save` | 保存草稿，可显式发布 | `card` |
| `card_publish` | 发布或撤回私有卡片 | `card_id`, `expected_revision`, `publish` |
| `card_report` | 报告指定修订版的问题 | `card_id`, `observed_revision`, `text` |
| `community_publish_propose` | 提交公开卡组快照供审批 | `target`, `source_deck_id`, `source_deck_revision`, `cards`, `title`, `description`, `tags`, `language`, `pseudonym`, `credits`, `sources`, `rights_statement`, `modification_note` |
| `community_publication_status` | 查询自己的提案状态 | `proposal_id` |
| `community_owner_card_reports` | 列出自己发布的卡组中待处理的逐卡报告 | — |
| `deck_list` | 列出卡组和张数 | — |
| `deck_create` | 创建卡组 | `title`, `language` |
| `deck_delete` | 永久删除卡组及其卡片 | `deck_id` |
| `card_list` | 分页列出卡片 | — |
| `card_get` | 读取单张卡片及媒体 | `card_id` |
| `card_upsert` | 批量新增或更新卡片 | `cards` |
| `card_delete` | 永久删除一张卡片 | `card_id` |
| `material_slice` | 将原始材料拆分为草稿 | `deck_id`, `text` |
| `tts_engines` | 列出语音引擎和音色 | — |
| `tts_submit` | 提交持久语音合成任务 | `request_id`, `card_ids` |
| `tts_submission_status` | 读取逐项合成回执 | `request_id` |
| `tts_synthesize` | 合成朗读语音并关联卡片 | `card_ids` |
| `bgm_list` | 列出可用背景音乐 | — |
| `bgm_match` | 按标签、能量和节奏匹配音乐 | — |
| `bgm_assign` | 给卡片或卡组分配音乐 | `assignment` |
| `bgm_generate` | 生成合成背景音乐 | `title` |
| `bgm_clip` | 按音频帧裁剪循环片段 | `request_id`, `track_id`, `start_frame`, `end_frame` |
| `bgm_upload` | 上传有使用权的 WAV | `title`, `energy`, `bpm`, `audio_base64`, `license` |
| `feed_preview` | 预览信息流及预取清单 | — |
| `learning_stats` | 汇总学习统计 | — |
| `explanation_reconcile` | 核对并结算解析用量 | `request_id`, `evidence` |
| `explanation_lookup` | 查询已有解析请求 | `request_id` |
| `card_explain` | 生成卡片解析 | `card_id` |
| `deck_export_portable` | 导出包含媒体的便携包 | `deck_id` |
| `deck_import_portable` | 导入内嵌媒体的便携包 | `pack` |
| `deck_export` | 导出含媒体引用的卡组 | `deck_id` |
| `deck_import_apkg` | 将旧版 Anki 包导入新卡组 | `apkg_base64` |
| `deck_import_status` | 查询已接收的导入任务 | `request_id` |
| `deck_import` | 导入 DeckPack 内容 | `pack` |

</div>

## 处理结果

除传输状态外，还应检查结果中的 `isError` 标志。对于已持久接收的导入或语音请求，先查相应的状态工具，再决定是否重试。
