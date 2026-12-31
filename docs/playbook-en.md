---
layout: tips
title: Agent Playbook
lang: en
---

<nav class="site-nav" aria-label="Navigation">
  <a href="en.html">Interaction tips</a>
  <a href="skills-en.html">Skills &amp; tools</a>
  <a href="playbook-en.html" aria-current="page">Agent Playbook</a>
  <a class="language-link" href="playbook.html" hreflang="zh-CN" lang="zh-CN">中文</a>
</nav>

# Agent Playbook

Send the first card’s instructions to Codex with web and local file access. The default scope is your personal environment.

## Personal setup {#setup}

### Send this to Codex {#install}

**Beginner**

- Check the target machine first. With only remote sandbox access, return proposed files and paths and mark them uninstalled.
- Inspect existing configuration. Use AGENTS.md under CODEX_HOME (default ~/.codex). If AGENTS.override.md takes precedence, skip the rules and report the override.
- Back up files before editing. Merge only missing principles. Save each skill including front matter at ~/.agents/skills/<name>/SKILL.md. Skip and report differing same-name skills.
- Read files back. In a fresh session verify the rules and all three skill names. If loading cannot be checked, report “written, loading unverified”. Roll back only additions from this run.

```text
Use https://tmpbook.github.io/ai-interaction-tips/playbook-en.html to configure local Codex for the current user. Install only the personal principles and three skills. Follow the merge and verification steps. Preserve existing settings, skip identical content and report conflicts without overwriting. Leave projects, permissions and automations alone. Report paths, backups, verification and open items.
```

### Personal principles {#principles}

**Beginner**

- Lead with outcomes, explain tradeoffs with examples and act within scope. Pilot costly batches with two samples.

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

## On-demand skills {#procedures}

### Diagnose bugs {#root-cause-analysis}

**Advanced**

- Reproduce the failure and test competing explanations. `root-cause-analysis`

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

### Independent review {#independent-review}

**Advanced**

- Give a fresh reviewer the requirements and artifact before sharing the author’s verdict. `independent-review`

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

### Audit rules {#rule-audit}

**Advanced**

- Save repeated failures as examples. Change one rule at a time and rerun the same tasks. `rule-audit`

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

## Automated verification {#checks}

### Check bilingual card IDs {#check-example}

**Advanced**

- This repository-specific example is excluded from personal setup.
- Run with Python 3 from the repository root to detect missing, repeated or reordered IDs. Review translation quality separately.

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
