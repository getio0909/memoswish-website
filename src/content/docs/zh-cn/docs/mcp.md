---
title: "MCP 概览"
description: "通过模型上下文协议（MCP）连接客户端，制作学习材料、添加媒体或预览复习信息流。"
---

## 选择传输方式

受信任的本机客户端可启动 `memoswishd mcp-stdio`。未指定令牌时，进程使用本机所有者身份。请提供二进制的绝对路径和明确的数据目录。嵌入式安装同一时间仅允许一个写入进程；请先停止 HTTP 服务，或直接连接正在运行的 HTTP 入口。

~~~json title="MCP client configuration"
{
  "mcpServers": {
    "memoswish": {
      "command": "/opt/memoswish/memoswishd",
      "args": ["--data-dir", "/srv/memoswish/data", "mcp-stdio"]
    }
  }
}
~~~

## 通过 HTTP 连接

使用 Streamable HTTP，地址为 `https://learn.example.org/mcp`，将域名替换为自己的服务端域名。在客户端的凭据存储中配置限定范围的 Bearer 令牌，或在启用 OAuth 的认证部署上走授权流程。传输使用 POST。初始化后调用 `tools/list` 获取名称与输入模式。

## 制作第一份材料

用 `deck_list` 查找卡组，或用 `deck_create` 创建卡组。用 `material_slice` 预览拆分后的卡片再保存，使用 `feed_preview` 查看可能刷到的内容。参阅[令牌与权限](../tokens/)和[完整工具清单](../tools/)。
