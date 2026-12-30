# 本机技能备份

将整个项目复制到新电脑，在项目根目录打开 PowerShell，运行以下命令安装 50 个 Codex 技能。完成后重启 Codex。

```powershell
./install.ps1
```

如需同时安装 Claude 的 darwin-skill 版本，运行 `./install.ps1 -IncludeClaude`。加上 `-WhatIf` 可预览。脚本会跳过已有的同名目录，保留新电脑上的版本。

也可手动将下表中各目录的**内容**复制到对应位置。`~` 表示当前用户的主目录。

| 项目目录 | 目标目录 | 技能数 |
| --- | --- | ---: |
| skills/codex | ~/.codex/skills | 10 |
| skills/agents | ~/.agents/skills | 40 |
| skills/claude | ~/.claude/skills | 1 |

仅备份本地技能及其配套文件，未包含 Codex 内置技能、插件、账号配置或外部工具。部分技能需要手动调用。
