---
title: "令牌与权限范围"
description: "为 MCP 客户端按任务授予权限，并设置有效期。"
---

## 在本机签发 API 令牌

在安装数据目录运行 CLI 前，停止嵌入式服务和其他写入者，沿用相同的配置和环境。下面的令牌有效期为七天，只能读取本机所有者的卡组。要指定多租户用户，可通过 `--email` 提供该用户的账户地址。

~~~sh title="Terminal"
memoswishd --data-dir ./data token create \
  --name deck-reader --scopes content:read --ttl-days 7
~~~

令牌明文只显示一次。妥善保存，重新启动服务，然后在客户端配置 Bearer 令牌。省略权限范围会授予 `*`，省略有效期会生成没有到期时间的令牌。

## 按操作分配权限

读取卡组需要 `content:read`，保存卡片需要 `content:write`。自动生成语音还可能需要 `content:read` 和 `tts:generate`；保留 Anki 图片需要 `media:write`，预览信息流使用 `feed:read`。按所用工具和选项授予所需权限。

远程客户端也可使用 OAuth。在多租户 HTTPS 部署中需显式启用。OAuth 授权受请求的权限范围和用户当前角色共同限制。
