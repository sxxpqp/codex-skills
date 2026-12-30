---
name: mysql-ops
description: 排查 MySQL 慢查询、锁等待、复制延迟及主从故障，审查和执行 MySQL 备份恢复与 XtraBackup 增量链验证。普通业务 SQL 编写无需触发。
---

# MySQL 运维与恢复

先识别实例、版本、发行版、拓扑角色和时间范围。优先读取已有日志与配置，凭据用已有安全连接配置，输出隐藏连接串、SQL 字面量和用户数据。仅审查脚本时保持离线。涉及生产变更时结合 $production-ops-guardrails。

## 按症状取证

- 慢查询先比较同一时间窗的请求量、延迟和扫描行数。有权限时对 performance_schema.events_statements_summary_by_digest 取两次快照，按总耗时增量和执行次数增量定位热点，检查统计重置。结合索引与普通 EXPLAIN 判断，EXPLAIN ANALYZE 会执行语句，线上慎用。
- 行锁先用 sys.innodb_lock_waits 或版本支持的 data_lock_waits 关联等待方、阻塞方、事务开始时间。DDL 卡住检查 metadata_locks。区分长事务与正在执行的语句，先确认业务归属及回滚成本再考虑终止连接。
- 复制先按版本选择 SHOW REPLICA STATUS 或 SHOW SLAVE STATUS，分通道检查接收线程、应用线程、最后错误、GTID 或位点差距。延迟为 NULL 或 0 均不足以证明一致。跳过事务、重置位点、切主须单独明确范围及数据风险。

## XtraBackup 恢复路径

1. 对照源库、目标库与备份工具版本、密钥可用性、存储空间、完成日志和校验值。列出每份 xtrabackup_checkpoints 的 backup_type、from_lsn、to_lsn 及来源。确认同一来源的完整基线。
2. 按上一份 to_lsn 等于下一份 from_lsn 连接，禁止用 last_lsn 或目录时间替代。遇到缺口、分叉或来源不明，列出可证实的恢复点和缺失证据，暂停依赖该链的恢复。
3. 保留原件，在独立工作副本解密、解压并 prepare。按对应版本流程，基线与仍需合并后续增量的步骤保持 --apply-log-only，逐份向基线合并，最后完成完整 prepare。每步验证退出状态与完成日志。不要重复套用已修改的增量目录。
4. 先在隔离实例演练，阻止意外复制和业务写入。实际 copy-back 前核对实例已停、目标数据目录为空、旧数据可回退及属主正确。需要时间点恢复时另核验 binlog 起点、覆盖范围与停止边界。
5. 验证启动日志、关键表、业务抽样和恢复时间点。区分元数据连续、准备成功和实际恢复验证。报告剩余数据缺口及可回退条件。
