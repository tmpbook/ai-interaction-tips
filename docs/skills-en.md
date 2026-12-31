---
layout: tips
title: AI Skills & Tools
lang: en
---

<nav class="site-nav" aria-label="Navigation">
  <a href="en.html">Interaction tips</a>
  <a href="skills-en.html" aria-current="page">Skills &amp; tools</a>
  <a href="playbook-en.html">Agent Playbook</a>
  <a class="language-link" href="skills.html" hreflang="zh-CN" lang="zh-CN">中文</a>
</nav>

# AI Skills & Tools

Choose the tool that fits the task, the available inputs and the expected deliverable. Start with one tool, read its guide and check that your environment supports it. If none fits, proceed directly.

## Frontend design and development

### [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

Design a new interface or establish shared colors, typography and component styles across pages.

Design system skill. Install it for your coding agent. The design search uses Python 3. [Usage guide](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#installation)

### [Impeccable](https://github.com/pbakaus/impeccable)

Review a working interface for readability and visual hierarchy, then refine the affected elements.

UI review skill. Install and initialize it in the project, use `critique` for feedback, then `polish` for refinements. [Usage guide](https://impeccable.style/docs)

### [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance)

Choose CSS or Web APIs supported by your target browsers when implementing features such as dialogs or animations.

Web platform skills. With Node.js 22 or later, use `search` to find a topic and `retrieve` to read the guide. [Usage guide](https://developer.chrome.com/docs/modern-web-guidance)

### [Playwright CLI](https://github.com/microsoft/playwright-cli)

After changing a page, run the same task on desktop and mobile. For a filter, select a topic and check which items remain. For a layout fix, compare element widths at the same viewport. Capture a screenshot of any mismatch.

Browser automation CLI with an optional agent skill. Requires Node.js 20 or later, a working browser and a reachable test page. [Agent skill](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/tools/skills/playwright-cli/SKILL.md)

### [ego-browser](https://github.com/citrolabs/ego-lite)

Choose ego-browser to pick up where you left off in ego lite. For example, sign in and open several reports, then have the agent compare figures across tabs while you review the original pages. For repeatable browser tests, prefer Playwright CLI.

A Chromium browser shared by you and your agent. Install ego lite on macOS or Windows. The agent needs to run `ego-browser skill` on that computer to read the guide for the installed version. [Agent skill](https://github.com/citrolabs/ego-lite/blob/main/skills/ego-browser/SKILL.md)

## Documents and knowledge bases

### [Jina AI Reader](https://jina.ai/)

Use Reader to turn public web pages into Markdown before summarizing articles, comparing technical docs or building a knowledge base. For pages that require signing in or interacting with controls, use ego-browser.

Prefix the full URL with `https://r.jina.ai/`. Try [https://r.jina.ai/https://example.com/](https://r.jina.ai/https://example.com/). [Usage guide](https://jina.ai/reader/)

### [MarkItDown](https://github.com/microsoft/markitdown)

When a report or slide deck needs to be summarized, compared or added to a knowledge base, convert it to Markdown first. Check key figures and complex tables against the original.

Python converter with format-specific dependencies. For a slide deck, install `markitdown[pptx]` and run `markitdown slides.pptx -o slides.md`. Scanned pages need a separate OCR step. [Usage guide](https://github.com/microsoft/markitdown#usage)

### [Graphify](https://github.com/Graphify-Labs/graphify)

Trace module dependencies in an unfamiliar codebase and build a graph you can query again later.

CLI and agent skill. Build the graph from local project files. Semantic analysis of documents also needs an assistant model or API key. [Usage guide](https://docs.graphify.com/quickstart)

## Workflow orchestration and project management

### [RAGFlow](https://github.com/infiniflow/ragflow)

Build an ongoing question-answering workflow over a document collection, with citations back to the source passages.

Retrieval-augmented generation platform. Use an accessible instance with documents ingested and models configured. [Usage guide](https://github.com/infiniflow/ragflow/blob/HEAD/docs/quickstart.mdx)

### [Plane](https://github.com/makeplane/plane)

Track issues, owners and cycles over time, and update tasks in a shared team workspace.

Project management platform. Use a cloud or self-hosted workspace with project permissions for the updates you need. [Usage guide](https://github.com/makeplane/plane#-installation)

## Diagramming

### [Archify](https://github.com/tt-a1i/archify)

Turn an architecture, learning path or plan into an interactive HTML walkthrough that readers can explore.

Interactive diagram skill. Load the full skill package in a compatible agent and open the generated HTML in a browser. [Usage guide](https://github.com/tt-a1i/archify/blob/HEAD/archify/SKILL.md)

### [Diagram Design](https://github.com/cathrynlavery/diagram-design)

Produce a publication-ready flowchart, comparison or architecture diagram that matches a brand or presentation.

Diagramming skill. Load the full package in a compatible agent to produce a self-contained HTML file with embedded SVG. [Usage guide](https://github.com/cathrynlavery/diagram-design/blob/HEAD/skills/diagram-design/SKILL.md)

## Resource directories {#resource-directories}

### [Awesome](https://github.com/sindresorhus/awesome)

When the tools here don’t fit or you’re exploring an unfamiliar field, use Awesome to find topic-specific lists and shortlist projects.

Open the [contents](https://github.com/sindresorhus/awesome#contents) in a browser and choose a platform, language or development area. For example, to find a frontend profiling tool, look for performance lists under Front-End Development. Check each project’s repository for browser support, recent maintenance and licensing. Share the best one to three matches with links and tradeoffs.
