---
name: darwin-skill
description: "Audit or optimize installed skills, including token cost and trigger accuracy. Use a light pass by default; full scoring only when requested."
---

# darwin-skill

默认做一次低成本、可回滚的优化，目标由用户决定；“降低 token”不等于每个技能都跑全套评分。

1. 先枚举名称、description 长度和入口字节数；仅完整读取触发过宽、过长或重复的候选。不批量读取所有技能和 references。
2. 针对用户目标提出少量真实场景：正常触发、相邻任务不触发、风险边界；轻量模式只检查这些场景与文件结构，不生成主观分数或虚构效果收益。
3. 缩短常驻 description；保留入口必要约束，把按任务才需要的模板/长案例拆成有明确读取条件的 references。保留调用策略与实际安全边界，不因省 token 自动禁用技能。
4. 准备具体改稿和原文备份；已有优化授权可继续，写入范围和沙箱权限仍以当前会话为准。不自动创建 Git 分支、提交、push 或修改系统/插件缓存。
5. 验证 frontmatter、引用可达性、参考内容完整性和典型场景。复杂路由改写可用一次独立审阅，明确限定预算和停止条件；轻量压缩不默认并行跑 with-skill/baseline。
6. 报告实际入口/描述长度变化，区分字节数和 token；未做真实行为测试就明确说明，不把 dry-run 当作实测评分。

仅用户明确要求完整 Darwin 评分、盲测或多轮实验时，按需读取下面的评分与工作流参考。保留其中用户检查点；轮数以用户预算为上限，收益停滞就停止。成果卡片只在用户要求时生成。


## 按需参考

以下为保留的原始细节；只读取当前分支需要的章节，示例不能覆盖目标项目与当前用户要求。

- 背景：[按需读取](references/token-detail-01.md)
- 设计哲学：[按需读取](references/token-detail-02.md)
- 评估 Rubric（9维度，总分100）：[按需读取](references/token-detail-03.md)
- Runtime 适配性审查（gate 项，独立于 9 维度评分）：[按需读取](references/token-detail-04.md)
- 自主优化循环：[按需读取](references/token-detail-05.md)
- results.tsv 格式：[按需读取](references/token-detail-06.md)
- 实战 high-leverage 操作（精髓速查）：[按需读取](references/token-detail-07.md)
- 优化策略库：[按需读取](references/token-detail-08.md)
- 异常与边界条件：[按需读取](references/token-detail-09.md)
- darwin 操作反例黑名单（dim9 应用：darwin 自己优化时不要做的事）：[按需读取](references/token-detail-10.md)
- 约束规则：[按需读取](references/token-detail-11.md)
- 使用方式：[按需读取](references/token-detail-12.md)
- 设计灵感：[按需读取](references/token-detail-13.md)
- 成果卡片生成（Result Card）：[按需读取](references/token-detail-14.md)
