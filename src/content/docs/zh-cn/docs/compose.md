---
title: "用 Compose 运行服务端"
description: "在私有容器中创建工作区，在本机或 Caddy 后面运行服务端镜像。"
---

GHCR 的 `linux/amd64` 和 `linux/arm64` 镜像均为 **Tier 2，尽力支持，不在 E4 资格验证范围内**。配置目前仍默认使用 `MEMOSWISH_VERSION=1.0.3`。如需运行当前版本，请在 `.env` 中设为 `MEMOSWISH_VERSION=1.0.4`，或固定已发布的镜像索引 `1.0.4@sha256:06feee593b4b7ff2b91c0b4603f240cb7c46f04c1b2f1d584594d2b1a0047abc`。[Compose 目录](https://github.com/getio0909/memoswish/tree/main/deploy/compose)已在主分支公开。请把**整个目录**复制到专用的安装目录，其中包括隐藏的 `.env.example`、`config/`、脚本和所有 YAML 叠加文件。目前可下载的原生压缩包，见[安装服务端](../install-server/)。

## 初始化安装

请准备 Docker Engine 28 及以上版本和 Compose 插件，或已配置 Compose 提供程序的 rootless Podman。此外还需要 Unix shell、OpenSSL、curl 和本地磁盘。在复制好的目录中运行下列命令；使用 Podman 时，改为 `ENGINE=podman`。

~~~sh title="Terminal"
export ENGINE=docker
./init.sh
~~~

请妥善保管 `.env` 和 `.env.postgres-password`。在 `.env` 中设置固定且唯一的 `COMPOSE_PROJECT_NAME`。如果宿主机的 8787 端口已被占用，可把该文件中的 `MEMOSWISH_LOCAL_PORT` 改为空闲端口。引导前，先选定**一种**数据库。

**SQLite** 把数据库、媒体和签名密钥保存在项目的 `data` 卷中。本机部署使用以下配置。

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" "$@"; }
~~~

**PostgreSQL** 使用专用的 PostgreSQL 17 数据卷，资产和密钥仍保存在 `data` 中。如需此方案，请在新安装中选用下列叠加文件和 profile，之后在每个维护终端中继续沿用。为已有的 SQLite 安装添加此配置，不会迁移数据。

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml:postgres.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" --profile postgres "$@"; }
~~~

## 创建所有者并登录

请把示例邮箱换成自己的邮箱，并按提示输入强密码。一次性引导容器会在自身的回环地址上启动临时服务，不向宿主机发布端口。它会创建工作区所有者并验证密码登录，成功退出后，即可启动关闭注册的常规服务。

~~~sh title="Terminal"
dc --profile bootstrap run --rm bootstrap owner@example.com
dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
~~~

**容器内**的 8788 端口应返回 `ok`。在同一台机器的客户端中输入 `http://127.0.0.1:8787`；若改过宿主机端口，请使用实际端口。然后用新创建的所有者账户登录。该端口只在宿主机的回环地址上发布。USB 连接方法见[连接服务端](../connect/)。

## 开启公网 HTTPS

先把 DNS 指向宿主机，并放行入站 TCP 80/443。在 `.env` 中设置 `MEMOSWISH_DOMAIN=learn.example.com`，并换成真实域名。默认绑定 `MEMOSWISH_HTTP_PUBLISH=80` 和 `MEMOSWISH_HTTPS_PUBLISH=443`。rootless 引擎需要获得绑定权限，或者把公网 80/443 转发到所选的高端口。请保留原项目名、卷和密码文件，先停止本机实例，再切换配置。如果使用 PostgreSQL，请在下列公网文件列表末尾追加 `:postgres.yaml`，并保留 postgres profile。

~~~sh title="Terminal"
dc down
export COMPOSE_FILE=compose.yaml:public.yaml
dc config >/dev/null && dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
~~~

容器内应返回 `ok`，公网 HTTPS 匿名访问应返回 **401**。请在新的 HTTPS 基地址上，用原所有者账户登录。显式选择公网配置文件后，不会再载入本机端口映射。Caddy 证书保存在 `caddy_data` 中。

## 备份与回滚

变更版本前，请记录原镜像标签和摘要。先停止所有写入者，再用 `backup.sh` 备份安装目录和已停写的卷，并核对 `SHA256SUMS`。随后用固定的原镜像恢复到全新项目，重放删除和撤销记录，再私下验证所有者登录、卡组和媒体。完整命令见 [PostgreSQL](https://github.com/getio0909/memoswish/tree/main/deploy/compose#optional-postgresql)、[冷备份与恢复](https://github.com/getio0909/memoswish/tree/main/deploy/compose#cold-backup-and-restore)以及[升级与回滚](https://github.com/getio0909/memoswish/tree/main/deploy/compose#upgrade-and-rollback)。
