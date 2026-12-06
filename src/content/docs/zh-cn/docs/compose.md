---
title: "用 Compose 运行服务端"
description: "在私有容器中创建工作区，在本机或 Caddy 后面运行 RC 镜像。"
---

GHCR 的 `linux/amd64` 和 `linux/arm64` 镜像均为 **Tier 2，尽力支持，不在 E4 资格验证范围内**。配置默认使用 `MEMOSWISH_VERSION=1.0.0-rc.1`。[Compose 目录](https://github.com/getio0909/memoswish/tree/main/deploy/compose)即将在主分支公开。公开后，把**整个目录**复制到专用安装目录，包括隐藏的 `.env.example`、`config/`、脚本和所有 YAML 叠加文件。现在可下载的原生压缩包见[安装服务端](../install-server/)。

## 初始化安装

准备 Docker Engine 28 及以上版本和 Compose 插件，或已配置 Compose 提供程序的 rootless Podman。还需要 Unix shell、OpenSSL、curl 和本地磁盘。在复制好的目录中运行下列命令；使用 Podman 时改为 `ENGINE=podman`。

~~~sh title="Terminal"
export ENGINE=docker
./init.sh
~~~

妥善保管 `.env` 和 `.env.postgres-password`。在 `.env` 中设置固定且唯一的 `COMPOSE_PROJECT_NAME`。若宿主机 8787 已被占用，可将该文件中的 `MEMOSWISH_LOCAL_PORT` 改为空闲端口。引导前先选定**一种**数据库。

**SQLite** 将数据库、媒体及签名密钥保存在项目的 `data` 卷中。本机部署使用以下配置。

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" "$@"; }
~~~

**PostgreSQL** 使用专用的 PostgreSQL 17 数据卷，资产与密钥仍保存在 `data`。如需此方案，请在新安装中选择下列叠加文件和 profile，之后在每个维护终端沿用。为已有 SQLite 安装添加此配置不会迁移数据。

~~~sh title="Terminal"
export COMPOSE_FILE=compose.yaml:compose.override.yaml:postgres.yaml
project=$(./backup.sh project-name)
dc() { "$ENGINE" compose -p "${project:?}" --profile postgres "$@"; }
~~~

## 创建所有者并登录

将示例邮箱换为自己的邮箱，并按提示输入强密码。一次性引导容器会在自身回环地址启动临时服务，不向宿主机发布端口。它创建工作区所有者并验证密码登录，成功退出后即可启动关闭注册的常规服务。

~~~sh title="Terminal"
dc --profile bootstrap run --rm bootstrap owner@example.com
dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
~~~

**容器内**的 8788 应返回 `ok`。在同机客户端中输入 `http://127.0.0.1:8787`；若改过宿主端口，使用实际值。用新所有者账户登录。该端口只在宿主机回环地址发布。USB 连接方法见[连接服务端](../connect/)。

## 开启公网 HTTPS

将 DNS 指向宿主机，放行入站 TCP 80/443。在 `.env` 中设置 `MEMOSWISH_DOMAIN=learn.example.com`，改用真实域名。默认绑定 `MEMOSWISH_HTTP_PUBLISH=80` 和 `MEMOSWISH_HTTPS_PUBLISH=443`。rootless 引擎需要绑定权限，或将公网 80/443 转发到所选高端口。保留原项目名、卷和密码文件，先停止本机实例，再切换配置。如使用 PostgreSQL，请在下列公网文件列表末尾追加 `:postgres.yaml` 并保留 postgres profile。

~~~sh title="Terminal"
dc down
export COMPOSE_FILE=compose.yaml:public.yaml
dc config >/dev/null && dc up -d
dc exec -T memoswishd curl --noproxy '*' --retry 15 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8788/readyz
curl -sS -o /dev/null -w '%{http_code}\n' https://learn.example.com/v1/decks
~~~

容器内应返回 `ok`，公网 HTTPS 匿名访问应返回 **401**。在新 HTTPS 基地址用原所有者账户登录。显式选择公网配置文件后，本机端口映射不再载入。Caddy 证书保存在 `caddy_data`。

## 备份与回滚

变更版本前请记录原镜像标签和摘要。停止全部写入者，用 `backup.sh` 备份安装目录及停写的卷，并核对 `SHA256SUMS`。用固定的原镜像恢复到全新项目，重放删除和撤销记录，再私下验证所有者登录、卡组和媒体。完整命令见 [PostgreSQL](https://github.com/getio0909/memoswish/tree/main/deploy/compose#optional-postgresql)、[冷备份与恢复](https://github.com/getio0909/memoswish/tree/main/deploy/compose#cold-backup-and-restore)及[升级与回滚](https://github.com/getio0909/memoswish/tree/main/deploy/compose#upgrade-and-rollback)。
