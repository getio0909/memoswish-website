---
title: "命令行"
description: "使用 memoswishd 启动服务、查看配置或进行本机维护。"
---

## 查看命令与选项

以下示例假定构建的二进制已加入 PATH，也可以换成完整路径。全局选项包括 `--config`、`--bind`、`--data-dir`、`--database-url`、`--profile` 和 `--role`。

~~~sh title="Terminal"
memoswishd --help
memoswishd token create --help
memoswishd --config ./memoswishd.toml config
~~~

## 常用操作

<div class="doc-table" tabindex="0" role="region" aria-label="可滚动的参考表">

| 命令 | 用途 |
| --- | --- |
| `serve` | 启动 HTTP API 和已启用的 MCP 入口，是默认子命令。 |
| `mcp-stdio` | 通过标准输入和输出提供 MCP 服务。 |
| `config` | 显示脱敏后的生效配置。 |
| `seed` | 在本地单用户租户中写入演示内容。 |
| `token create` | 签发 API 令牌。 |
| `content-orphan-report` | 统计孤立内容，不执行迁移或清理。 |

</div>

本机写入命令会获取嵌入式安装锁，写入演示内容或签发令牌前请先停机。实例见[令牌与权限](../tokens/)和[冷备份与恢复](../backup/)。
