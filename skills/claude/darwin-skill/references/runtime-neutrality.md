# Runtime 中立性审查

> darwin-skill 的按需参考资料。SKILL.md 只保留了 Phase 1 强制跑的那条 grep 命令，
> 完整对照表、例外判定规则、各阶段审查时机放在这里。

## 为什么要做这项审查

skill 应当能在 Codex / Cursor / OpenClaw / Hermes / Gemini CLI / OpenCode 等 50+ skills-compatible
runtime 中通用。若文中出现「在 X 里」「X 用户」这类措辞，其他 runtime 的 agent 在解析时会
误判为「这不是给我用的」而直接拒装。

**实例**：`nuwa-skill` 因为满篇单一 runtime 措辞，被 Marvis agent 拒绝加载。

## 红灯 / 绿灯对照表

| 判定 | 模式 | 示例 |
|---|---|---|
| 🔴 红灯 | 「在 <runtime> 里」 | 在 Codex 里运行 |
| 🔴 红灯 | 「<runtime> skill / <runtime> 用户」 | Codex skill、Codex 用户 |
| 🔴 红灯 | 「Cursor only」等排他标注 | Cursor only |
| 🔴 红灯 | 硬编码单 runtime 安装路径 | `~/.codex/skills/<name>` |
| 🔴 红灯 | 单 runtime 命令且无 fallback | `/plugin install` |
| 🔴 红灯 | badge 钉死单一 runtime | 只有一个 runtime 的 badge |
| 🟢 绿灯 | runtime-neutral 措辞 | 「在任何 skills-compatible runtime 中」 |
| 🟢 绿灯 | 多路径表 + auto-detect | 「一行命令（auto-detect）+ 手动路径表」 |

## 例外：以下「runtime 痕迹」不算红灯

1. frontmatter 中的触发词（用于匹配用户说法，正当）
2. 花叔生态内部 skill 名引用（如 `huashu-slides`）
3. 明确标注了 runtime-specific 的独立章节（读者可选跳过）
4. commit message
5. skill 名本身绑定单一 runtime 的（如 `xxx-codex`）整体跳过本项

## 各阶段审查时机

| 阶段 | 做什么 |
|---|---|
| Phase 1（基线评估） | **强制跑一次红灯扫描**；命中则 Phase 2 第一轮强制定为 P0 runtime drift 修复 |
| Phase 2（每轮改动前） | 对照反例黑名单检查是否新引入 runtime 措辞 |
| Phase 3（汇总前） | 复查最终版本无残留红灯 |

## 扫描命令

```bash
grep -nE "(在 Codex|Codex skill|Codex 用户|Cursor only|Codex 中|^\[!\[Codex|~/\.Codex/skills/[a-z]|/plugin install\b)" SKILL.md README.md 2>/dev/null
```

输出非空 = 红灯命中 → 在 results.tsv 的 note 列记 `runtime_warn=N`。

> 注意：上面这条命令的模式串是诊断工具的一部分，**它本身出现在 skill 里不算违规**。
> 判定应针对 SKILL.md/README 的实际内容，而非扫描器自身。

## 修复手法（P0）

- 红灯措辞 → 替换为 runtime-neutral 措辞
- 单 badge → 改为 `Agent Skills Standard` + `skills.sh` + `Multi-Runtime` 三个中立 badge
- 单路径安装章节 → 改为「一行命令（auto-detect）+ 手动路径表 + 作为参考资料」三层结构
- 硬编码 runtime 工具且无 fallback → 给通用替代方案，或显式标注「仅在某 runtime 可用」
