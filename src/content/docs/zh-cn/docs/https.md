---
title: "用 Caddy 配置 HTTPS"
description: "用 HTTPS 代理需要登录的实例，健康检查和管理界面仅限内部访问。"
---

## 先在本机创建账户

使用[单实例配置文件](https://github.com/getio0909/memoswish-server/tree/main/deploy/single-instance)。以 `--config deploy/single-instance/bootstrap.toml serve` 在回环地址启动服务，通过客户端注册首个账户，退出后再登录验证密码。切换配置前先停机。

## 配置公网地址

复制一份仅供本机使用的 `public.toml`。保留原数据目录、`multi_tenant` 模式和关闭注册的设置。替换示例域名，包括 MCP 的主机与来源、CORS 和 OAuth 地址。OAuth 签发者与公共基地址须是同一 HTTPS 根地址，资源地址以 `/mcp` 结尾。

用新配置启动服务。将域名解析到 Caddy，允许验证证书，并持久保存证书目录。Caddyfile 与引用的 TLS 片段放在一起。将下面的示例域名替换为配置的域名。

~~~sh title="Terminal"
cd deploy/single-instance
export MEMOSWISH_DOMAIN=learn.example.org
caddy validate --config Caddyfile --adapter caddyfile
caddy run --config Caddyfile --adapter caddyfile
~~~

## 验证访问范围

通过 HTTPS 打开 `/v1/server-info`，确认匿名访问 `/v1/decks` 返回 401，原账户仍可登录。模板只转发业务路径并覆盖客户端 IP 头。后端保持回环监听，只信任直连代理。通过私有健康端口检查 `/readyz`。
