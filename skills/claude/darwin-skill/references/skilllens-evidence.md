# SkillLens 证据与实战案例

> darwin-skill 的按需参考资料，被 SKILL.md 的「Rubric 的实证基础」和「HL 实战案例」两处引用。
> 内容是 skill 作者记录的原始结论，**未经二次验证**；对外引用前请自行核对来源。

## 1. 论文依据

| 来源 | 关键结论 |
|---|---|
| SkillLens（arXiv 2605.23899） | LLM-as-judge 评估 skill 质量准确率仅 **46.4%**（接近随机）；加入 meta-skill 三维度后升至 **73.8%** |
| SkillOpt（arXiv 2605.23904） | validation-gated 设计：改进必须通过测试 prompt 实测验证，否则不接受 |

**对 rubric 的影响**：

- dim3（失败模式编码）、dim5（可执行具体性）加重权重 —— 来自 SkillLens meta-skill 维度
- dim9（反例与黑名单）为新增维度 —— 来自 SkillLens risk-action blacklist 维度
- dim8（实测表现）权重 23%，强制走 validation gate

## 2. 本机 controlled study

对 `huashu-research` 做 4 类 degradation，5 个独立 judge 盲测：

- 结果：一致判定 V1 > V2，Δ 均值 **+46.5**，5/5 high confidence
- **能做到的**：识别 gross degradation（明显退化）
- **做不到的**：fine-grained quality difference —— 细微质量差异 judge 分不出来
- **推论**：重要决策必须人审，不能只看分数自动 keep/revert

## 3. HL 实战案例数字

4 条 high-leverage 操作的实测提分：

| 案例 | Δ |
|---|---|
| huashu-gpt-image | +10.85 |
| huashu-weread-advisor | +14.9 |
| Codex-design | +16.5 |

## 4. 使用注意

- **dry_run 比例 > 30% 时 dim8 分数不可信**。早期 40 条记录中 67% 是 dry_run，且 0 revert —— 分数虚高的直接证据
- 至少保证 1 次真实 full_test，否则 dim8 的 23% 权重等于凭空打分
- 在 results.tsv 里对 dry_run 居多的优化显式打 ⚠️
