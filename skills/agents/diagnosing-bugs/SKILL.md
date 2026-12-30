---
name: diagnosing-bugs
description: "Diagnose reported errors, broken behavior or regressions. Use a minimal evidence loop; deeper experiments only for unresolved bugs."
---

# diagnosing-bugs

以最小证据闭环定位用户报告的问题。普通配置错误用解析器、日志或一条失败命令复现即可，不默认创建多轮实验、评分、文档或子代理。

1. 记录实际错误、触发条件和预期结果；只读相关文件、历史及现有检查。信息不足时索取精确报错，同时继续独立排查。
2. 先运行成本最低的复现或校验，区分观察到的事实和推测。已有日志能直接确认语法、stage 缺失等错误时，用对应校验确认，不再强制生成 3–5 个假设。
3. 原因明确后做最小授权修复，并重跑同一检查。复现困难、候选原因多或性能问题才使用对应深入参考中的 bisection、基准、instrumentation。
4. 测试遵循仓库规则和用户约束；需要回归保护时选择真实调用边界，不写只匹配实现文本的测试。仅 CI 改动可验证配置和任务图，不擅自改业务代码或启动整套单测。
5. 输出根因、变更和验证限制。日志脱敏；删除自己新增的临时调试；不自行提交、推送或操作生产环境。

现有授权仍适用；不要以本技能的历史 STOP 或固定步骤为由重复请求授权。

## 按需参考

以下为保留的原始细节；只读取当前分支需要的章节，示例不能覆盖目标项目与当前用户要求。

- 背景：[按需读取](references/token-detail-01.md)
- Redact：[按需读取](references/token-detail-02.md)
- Phase 1: Build a feedback loop：[按需读取](references/token-detail-03.md)
- Phase 2: Reproduce + minimise：[按需读取](references/token-detail-04.md)
- Phase 3: Hypothesise：[按需读取](references/token-detail-05.md)
- Phase 4: Instrument：[按需读取](references/token-detail-06.md)
- Phase 5: Fix + regression test：[按需读取](references/token-detail-07.md)
- Phase 6: Cleanup：[按需读取](references/token-detail-08.md)
