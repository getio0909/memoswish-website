---
title: "语音引擎"
description: "需要朗读卡片时，可以使用本机语音，也可以配置外部服务。"
---

## 启用本机语音

新安装的默认值是 `unconfigured`，仍然可以阅读和导入卡片。在服务端安装 eSpeak NG 可执行文件及语言数据，然后用服务账户查看可用音色。

~~~sh title="Terminal"
espeak-ng --voices
~~~

~~~toml title="memoswishd.toml"
[tts]
default_engine = "espeak-ng"
auto_detect_espeak = false
~~~

重启服务，通过 MCP 调用 `tts_engines` 检查引擎，再为一张卡片请求合成。eSpeak 的逐词对齐是估算结果，合成失败不会自动改播演示音。

## 其他适配器

[示例配置](https://github.com/getio0909/memoswish-server/blob/main/server/config/memoswishd.example.toml)支持命令行和 HTTP 适配器。命令行适配器可以从标准输入读取文本，通过标准输出返回 WAV。会调用远程服务的命令应视为外部传输。使用外部语音须获得相应用途的同意。HTTP 逐词边界可能由提供方返回，也可能是估算值。`placeholder` 仅供显式选择的演示场景使用。
