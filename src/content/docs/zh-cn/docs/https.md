---
title: "使用 Caddy 配置 HTTPS"
description: "在本机创建首位工作区所有者，关闭注册，再验证公网 HTTPS 入口。"
---

## 在回环地址创建首位所有者

按[下载页](../../download/)校验 RC，然后新建一个与 `server-rc` 同级的空安装目录，在其中打开 Bash。示例使用 x86_64 压缩包。两次启动都在这个目录中操作。请确认回环地址上的 API 端口 8787 和健康检查端口 8788 均未被占用。

~~~sh title="Terminal"
umask 077
tar -xzf ../server-rc/memoswishd-1.0.0-rc.1-x86_64-unknown-linux-gnu.tar.gz &&
git clone --depth 1 --branch v1.0.0-rc.1 https://github.com/getio0909/memoswish-server.git source &&
test "$(git -C source rev-parse HEAD)" = 72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c &&
cp source/deploy/single-instance/{bootstrap,public}.toml . &&
./memoswishd --config ./bootstrap.toml --data-dir "$PWD/data" serve
~~~

配套的 `bootstrap.toml` 在 `multi_tenant` 模式下开放注册。若通过 USB 连接 Android 设备，请先在服务端电脑上运行下面的命令。

~~~sh title="Terminal"
adb reverse tcp:8787 tcp:8787
~~~

然后在社区版客户端中选择自托管，填写 `http://127.0.0.1:8787`，注册工作区所有者。退出后重新登录，确认密码可用，再按 Ctrl+C 停止前台服务。原单用户 `local` 工作区的内容须通过[便携 DeckPack 导出和导入](../decks/)转入。

## 关闭注册并启动 Caddy

编辑安装目录里的 `public.toml`。保留 `mode = "multi_tenant"`、`registration_open = false`、两个回环监听地址、原数据目录和密钥，并把其中所有 `learn.example.com` 换成你自己的域名。CORS 和 MCP 允许来源使用 HTTPS 源，MCP 允许主机填裸域名，OAuth issuer 和 public base URL 填同一个 HTTPS 源，资源地址以 `/mcp` 结尾。`legacy` 密码模式支持密码登录，不提供邮件找回。请在原安装目录中启动。

~~~sh title="Terminal"
./memoswishd --config ./public.toml --data-dir "$PWD/data" serve
~~~

将公网 DNS 的 A 记录指向 Caddy；如果有可达的 IPv6，再添加 AAAA 记录。放行入站 TCP 80/443，并安装 Caddy（该标签的模板指定 2.11.9）。请给服务账户授予绑定端口和写入持久证书目录的权限。另开一个终端，回到安装目录，把下面的域名改为实际值。配套的启动脚本依赖同目录中的 `legacy-environment.sh`，Caddyfile 会载入其同目录的 `tls-acme.caddy`。

~~~sh title="Terminal"
cd source/deploy/single-instance
export MEMOSWISH_DOMAIN=learn.example.com
../../scripts/run-caddy caddy validate --config Caddyfile --adapter caddyfile &&
  ../../scripts/run-caddy caddy run --config Caddyfile --adapter caddyfile
~~~

Caddy 仅转发业务路径，并覆写 `X-Real-IP`。服务端只信任直接相连的回环代理。健康检查、指标和管理接口仅限回环访问。

## 验证公网访问边界

请把下例中的域名改为实际值，并保留 curl 的证书校验。准备一个仅自己可读的 `registration.json`，用一次性测试账户填写有效的 `email`、`password` 和 `display_name`。四项检查应依次返回 `ok`、服务端 JSON、匿名读取卡组 **401**、再次注册 **403**。最后在客户端填入 HTTPS 基地址，用原所有者账户登录并打开工作区。

~~~sh title="Terminal"
curl --fail http://127.0.0.1:8788/readyz
curl --fail https://learn.example.com/v1/server-info
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
curl -sS -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' \
  --data-binary @registration.json https://learn.example.com/v1/auth/sessions/register
~~~
