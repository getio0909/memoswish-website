---
title: "备份与恢复"
description: "为单实例安装创建冷备份，在隔离目录中演练恢复。"
---

## 停写并备份

脚本适用于 Linux、本地媒体，以及默认 SQLite 文件或专用 PostgreSQL 数据库。准备原二进制、配套脚本和迁移文件、Node、flock 和 GNU mv。sqlite3 需要支持 VACUUM INTO。停止所有写入者，包括 stdio 进程以及外部数据库或媒体写入程序。使用与服务进程相同的配置、工作目录和环境。

把以下路径替换为实际安装路径。备份父目录应位于数据目录之外且已经存在，目标目录必须是新目录。

~~~sh title="Terminal"
umask 077
scripts/backup-embedded /srv/memoswish/data /secure/backups/study-before-upgrade \
  --memoswishd /opt/memoswish/memoswishd --config /etc/memoswish/memoswishd.toml
(cd /secure/backups/study-before-upgrade && sha256sum --check --strict SHA256SUMS)
~~~

## 恢复并验收

~~~sh title="Terminal"
scripts/restore-embedded /secure/backups/study-before-upgrade /srv/study-restored \
  --memoswishd /opt/memoswish/memoswishd
~~~

用原二进制恢复到新目录。重新开放前，验证登录、媒体和复习历史。根据独立记录，核对并重新执行快照之后的删除、用途同意撤回和凭据撤销。

:::caution
快照含凭据和实际生效的配置。请加密保存、限制访问，只恢复来源可信的备份。保留原二进制，并单独备份外部音色、证书和服务配置。
:::

## PostgreSQL 配合本地媒体

备份命令增加 `--database-url postgres:///memoswish`。恢复时从 template0 创建新的空数据库，将新库 URL 传给恢复脚本。客户端工具（含 pg_dump 和 pg_restore）、源库和目标库应使用相同主版本。角色与授权需要单独重建。
