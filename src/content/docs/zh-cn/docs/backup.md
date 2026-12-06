---
title: "备份与恢复"
description: "对 SQLite 或 PostgreSQL 做冷备份，并在隔离环境中恢复整个安装。"
---

## 取得与二进制配套的工具

对于 v1.0.0-rc.1，请保存已校验的原二进制及 [RC 提交对应的服务端源码](https://github.com/getio0909/memoswish-server/tree/72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c)。二进制压缩包不含恢复工具。按下例克隆标签，或沿用 [HTTPS 指南](../https/)中的 `source` 目录，后续命令均在配套源码根目录执行。请一并保留 `scripts/backup-embedded`、`scripts/restore-embedded`、共用的 `scripts/backup-embedded.mjs`、环境检查脚本，以及完整的 `server/crates/memoswish-storage/migrations/` 目录。

~~~sh title="Terminal"
git clone --depth 1 --branch v1.0.0-rc.1 https://github.com/getio0909/memoswish-server.git source
cd source
git rev-parse HEAD
~~~

确认提交为 `72e52241fe79c90a2c74d5d2ee88fb2a6eea5c7c`。在 Linux 上准备 Node、util-linux 的 flock 和 GNU mv。停止全部写入者，包括服务端、stdio MCP、CLI 任务及外部数据库或资产写入者。沿用服务实际使用的环境、配置、原密钥和数据目录的绝对路径。请将示例路径换成实际值，备份目标须为数据目录以外的新目录，父目录须已存在且仅授权人员可访问。

## SQLite 与本地资产

安装支持 `VACUUM INTO` 的 sqlite3。完成冷备份并核对每项校验和后，在隔离主机的新目录中恢复可信快照。

~~~sh title="Terminal"
scripts/backup-embedded /srv/memoswish/data /secure/backups/study-sqlite \
  --memoswishd /opt/memoswish/memoswishd --config /etc/memoswish/memoswishd.toml
(cd /secure/backups/study-sqlite && sha256sum --check --strict SHA256SUMS)
~~~

~~~sh title="Terminal"
scripts/restore-embedded /secure/backups/study-sqlite /srv/study-restored \
  --memoswishd /opt/memoswish/memoswishd
~~~

## PostgreSQL 与本地资产

专用 PostgreSQL 数据库须持续停写，直到数据库、本地资产与密钥均完成备份。`psql`、`pg_dump`、`pg_restore`、源库和目标库须使用同一主版本。示例经本机套接字连接，可用 peer 认证或私有 `PGPASSFILE`。先在隔离目标上重建所需角色和授权。

~~~sh title="Terminal"
scripts/backup-embedded /srv/memoswish/data /secure/backups/study-pg \
  --memoswishd /opt/memoswish/memoswishd --config /etc/memoswish/memoswishd.toml \
  --database-url postgres:///memoswish
(cd /secure/backups/study-pg && sha256sum --check --strict SHA256SUMS)
~~~

从 `template0` 创建新的空目标库。恢复脚本会将恢复后的配置指向该库。若 SQL 成功但文件未就位，请保持该目标隔离，换用新的空库及目录重试。

~~~sh title="Terminal"
createdb --template=template0 memoswish_restore &&
  scripts/restore-embedded /secure/backups/study-pg /srv/study-restored \
  --memoswishd /opt/memoswish/memoswishd --database-url postgres:///memoswish_restore
~~~

## 恢复后验证

两种恢复命令都只写入文件，服务端仍处于停止状态。快照应加密保管，另存原二进制、JWT/OIDC 原密钥、服务配置、证书及外部语音资源。恢复出的生效配置 `learntokd.toml` 含有密钥。启动前请核对数据库目标和资产路径。

保持入口与外传关闭。恢复内容重新提供访问前，按[隐私恢复手册](https://github.com/getio0909/memoswish/blob/main/docs/privacy/recovery-runbook.md)重放独立保存的快照后删除、撤回和撤销记录。启动时使用原二进制、恢复出的 TOML，并显式指定**新**数据目录。在隔离主机上验证 `/readyz`、所有者登录、已知卡组、媒体和复习历史。

~~~sh title="Terminal"
/opt/memoswish/memoswishd --config /srv/study-restored/learntokd.toml \
  --data-dir /srv/study-restored/data --bind 127.0.0.1:8787 serve
~~~
