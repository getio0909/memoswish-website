---
title: "HTTP API 概览"
description: "了解运行中的服务如何提供客户端 API、信息流和健康探针。"
---

## 查看本机实例

默认回环单用户安装可执行下列命令：

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8787/v1/server-info
curl --fail http://127.0.0.1:8787/v1/decks
~~~

认证部署应使用 HTTPS 基地址并提供相应的 Bearer 凭据。不要将凭据放入 URL。

## 客户端接口

Memoswish 1.2.0 使用 HTTP JSON 协议 `2.37.0`。实际连接时，可通过 `GET /v1/server-info` 查看服务端报告的版本。参见[协议变更](../../changelog/#http-json-协议)。

<div class="doc-table" tabindex="0" role="region" aria-label="可滚动的参考表">

| 请求 | 用途 |
| --- | --- |
| `GET /v1/server-info` | 查看服务端信息和能力。 |
| `GET /v1/decks` | 获取当前工作区可见的卡组。 |
| `GET /v1/decks/{deck_id}/cards` | 列出卡组内的卡片。 |
| `GET /v1/feed` | 请求复习信息流。 |
| `POST /v1/feedback` | 提交学习事件。 |
| `GET /v1/privacy/state` | 读取调用者的隐私状态。 |

</div>

请求与响应的数据结构见[协议模式与示例数据](https://github.com/getio0909/memoswish/tree/main/protocol)。

## 运维接口

健康监听器上的 `/livez` 报告进程存活状态，`/readyz` 报告就绪状态。单实例模板为探针指定 8788 端口。管理界面和指标应保持私有。远程 MCP 客户端通过 `POST /mcp` 使用 [Streamable HTTP](../mcp/)。
