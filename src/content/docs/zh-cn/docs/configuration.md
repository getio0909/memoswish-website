---
title: "配置"
description: "用 TOML 配置单实例服务，并在重启前查看实际生效的设置。"
---

## 编写本机配置

把以下内容保存为配置文件，可以放在源码目录中，也可以在启动时传入绝对路径。指定健康检查端口后，探针每次都能用同一个地址。

~~~toml title="memoswishd.toml"
mode = "single_user"
bind = "127.0.0.1:8787"
health_bind = "127.0.0.1:8788"
data_dir = "data"

[tts]
default_engine = "unconfigured"
~~~

在仓库根目录运行以下命令，路径按实际位置调整。第一条命令会显示脱敏后的生效配置。

~~~sh title="Terminal"
./server/target/release/memoswishd --config ./memoswishd.toml config
./server/target/release/memoswishd --config ./memoswishd.toml serve
~~~

## 常用设置

<div class="doc-table" tabindex="0" role="region" aria-label="可滚动的参考表">

| 键 | 内置默认值 | 作用 |
| --- | --- | --- |
| `bind` | `"127.0.0.1:8787"` | 客户端与 MCP 监听地址 |
| `health_bind` | `"127.0.0.1:0"` | 健康检查，端口由系统分配 |
| `data_dir` | `"data"` | 安装数据 |
| `mode` | `"single_user"` | 以本机所有者身份访问 |
| `registration_open` | `false` | 开放自助注册 |
| `seed_demo` | `false` | 在没有卡组时写入中英混合的演示内容；1.9.0 之前默认为 `true` |
| `tts.default_engine` | `"unconfigured"` | 语音合成 |
| `feed.desired_retention` | `0.9` | 目标记忆保持率 |

</div>

:::note
对于支持覆盖的设置，优先级从高到低依次为命令行参数、环境变量、TOML 和内置默认值。修改配置后需要重启服务。
:::

[配置示例](https://github.com/getio0909/memoswish/blob/main/server/config/memoswishd.example.toml)还涵盖存储、MCP 主机名、身份提供方和语音适配器。

## 已有安装

部署配置使用文档列出的 `MEMOSWISH_*` 名称。请从服务单元、环境文件和启动脚本中移除 `LEARNTOK_*`。即使值为空，或同时设置了新名称，服务端也会拒绝旧名称。重启前，请用已安装的二进制检查生效配置。

默认 SQLite 文件仍为 `learntok.db`。请保留 `jwt_secret`、原数据目录和资产目录，以延续认证和已保存的内容。Bearer 认证域仍为 `learntok`，兼容请求头 `x-learntok-client-ip` 以及指标 `learntok_build_info`、`learntok_http_requests_total`、`learntok_tts_engines_registered` 也沿用原名。同一应用沙箱内，已有设备存储键保持兼容。

替换二进制前请参阅[升级步骤](../upgrading/)。
