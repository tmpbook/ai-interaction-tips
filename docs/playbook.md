---
layout: tips
title: Agent 工作规范
lang: zh-CN
---

<nav class="site-nav" aria-label="站点导航">
  <a href="./">交互技巧</a>
  <a href="skills.html">技能与工具</a>
  <a href="playbook.html" aria-current="page">Agent 工作规范</a>
  <a class="language-link" href="playbook-en.html" hreflang="en" lang="en">English</a>
</nav>

# Agent 工作规范

把第一张卡片的指令发给能读网页、能写本机文件的 Codex。默认只配置个人环境。

## 个人配置 {#setup}

### 把这段指令发给 Codex {#install}

**入门**

- 先确认目标是你日常使用的电脑。只有远程沙盒权限时，输出待合并内容和路径，标记为未安装。
- 先读取现有配置。个人规则放在 CODEX_HOME 指向的目录，默认是 ~/.codex/AGENTS.md。若有生效的 AGENTS.override.md，跳过规则写入并报告覆盖情况。
- 写入前备份要修改的文件。只合并缺少的原则。三个技能各自保存到 ~/.agents/skills/技能名/SKILL.md，保留开头的元数据。已有同名技能若内容不同，跳过并报告。
- 回读文件并核对内容。新开会话检查能否复述个人规则、在技能列表找到三个名称。无法验证加载时明确写“已写入，加载待确认”。回退时只撤销本次新增内容。

```text
请按 https://tmpbook.github.io/ai-interaction-tips/playbook.html 为当前用户配置本机 Codex。只安装个人工作原则和三个技能，按页面的合并与验收步骤执行。保留已有配置，跳过相同内容，遇到冲突只列出差异。不要修改项目、权限或自动化配置。报告实际路径、备份位置、验证结果和待确认项。
```

### 个人工作原则 {#principles}

**入门**

- 日常默认先说结论，用实例解释取舍，在授权内自主推进。高成本任务先做两个小样。

```text
## Personal working principles

- Define the outcome and acceptance criteria. Separate observations from hypotheses.
- Explain complex decisions in plain language with a concrete example and tradeoff.
- Reuse existing solutions. Prefer the smallest change that preserves required behavior.
- Proceed with authorized reversible steps. Obtain explicit authorization before merging, deleting user data, changing production or sending external messages. Respect project review gates.
- For costly or uncertain batches, test two representative samples first. Scale only when agreed criteria and budget are met.
- Verify the actual outcome. Preserve acceptance criteria. Disclose missing checks and use independent review for consequential work when authorized.
- Lead with the result or blocker, then give evidence, remaining work and next steps.
- When a correction recurs, propose a scoped rule or regression test. Review redundant rules against real examples before removal.
```

## 按需使用的技能 {#procedures}

### 排查根因 {#root-cause-analysis}

**进阶**

- 先复现，再用最小实验区分可能原因。 `root-cause-analysis`

```text
---
name: root-cause-analysis
description: Diagnose a reproducible bug or unexpected behavior before implementing a fix. Skip routine feature requests.
---

1. Capture expected and actual behavior, environment and a minimal failing example. Redact sensitive output.
2. Separate observed facts from possible causes. Choose a small test that distinguishes the leading explanations.
3. Run the test. If blocked, state what remains unknown and the next diagnostic step.
4. If a fix is authorized, make the smallest supported change. Repeat the original check and test nearby behavior.
5. Report evidence before and after, plus any remaining uncertainty.
```

### 独立验收 {#independent-review}

**进阶**

- 交给未参与实现的新会话，先看需求和产物，再对照作者自测。 `independent-review`

```text
---
name: independent-review
description: Review a consequential change or deliverable against its original requirements in a fresh review context.
---

1. Start with the requirements, acceptance criteria and artifact. If you authored it or have seen the verdict, disclose that limitation. Label your check a self-review when appropriate.
2. Work read-only. Check the main path, one boundary and one failure case. Run safe checks where available.
3. Record findings before reading the author's conclusions. Compare results afterward.
4. For each finding, give severity, location, evidence and reproduction steps. List untested areas. Never change the artifact or weaken tests during review.
```

### 精简规则 {#rule-audit}

**进阶**

- 同一问题反复纠正时，记录失败样例。每次只改一条规则，用同一批任务复测。 `rule-audit`

```text
---
name: rule-audit
description: Evaluate repeated corrections, overlapping agent rules or unreliable instructions using controlled comparisons.
---

1. Select representative tasks and past failures. Record baseline results and acceptance criteria.
2. In an isolated copy, vary one optional rule at a time. Keep inputs and model settings fixed. Repeat ambiguous cases. Preserve safety, permission and compliance requirements.
3. Compare errors, missed requirements and effort. Record uncertainty when evidence is sparse.
4. Propose keeping, merging or retiring the rule. Prefer a regression test for deterministic checks. Include a failing example and a rollback plan. Do not edit persistent instructions without authorization.
```

## 自动化验收 {#checks}

### 检查双语卡片是否一一对应 {#check-example}

**进阶**

- 示例仅适用于本站的目录结构，不随个人配置安装。
- 在仓库根目录用 Python 3 运行。检查卡片标识是否缺失、重复或顺序不一致，译文含义另行核对。

```python
from pathlib import Path
import re

def anchors(path):
    text = Path(path).read_text(encoding="utf-8")
    ids = re.findall(r"^### .+ \{#([a-z0-9-]+)\}$", text, re.M)
    if not ids or len(ids) != len(set(ids)) or len(ids) != len(re.findall(r"^### ", text, re.M)):
        raise SystemExit(f"Missing or duplicate card ID in {path}")
    return ids

if anchors("docs/index.md") != anchors("docs/en.md"):
    raise SystemExit("Card IDs or order differ")
print("Card IDs match")
```
