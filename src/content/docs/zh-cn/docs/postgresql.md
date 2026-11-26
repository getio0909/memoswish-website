---
title: "PostgreSQL"
description: "用独立的 PostgreSQL 数据库存储业务数据，媒体和安装密钥仍保存在本地数据目录。"
---

## 启动新安装

默认构建包含 PostgreSQL 驱动。为应用角色创建专用数据库，并授予建表权限。示例使用本机 Unix 套接字和 peer 认证，请以匹配的数据库角色执行。若已有服务占用相同端口，先停止它。

~~~sh title="Terminal"
createdb memoswish
./server/target/release/memoswishd --database-url postgres:///memoswish --data-dir ./pg-data serve
~~~

## 指定连接方式

可以在 TOML 中设置 `database_url`，在服务环境中设置 `MEMOSWISH_DATABASE_URL`，也可以使用上面的全局参数 `--database-url`。未设置时使用 SQLite。指向新数据库会创建另一套安装，原 SQLite 记录需要另行迁移。

数据目录须持久保存。数据库转储不含本地媒体和密钥，整套安装请按 [PostgreSQL 恢复流程](../backup/)备份。
