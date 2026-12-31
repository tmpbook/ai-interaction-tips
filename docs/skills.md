---
layout: tips
title: AI 技能与工具
lang: zh-CN
---

<nav class="site-nav" aria-label="站点导航">
  <a href="./">交互技巧</a>
  <a href="skills.html" aria-current="page">技能与工具</a>
  <a href="playbook.html">Agent 工作规范</a>
  <a class="language-link" href="skills-en.html" hreflang="en" lang="en">English</a>
</nav>

# AI 技能与工具

根据任务、手头材料和要交付的结果，优先选一个合适的工具。先读用法，确认当前环境能用，再执行。没有合适的工具就直接完成任务。

## 前端设计与开发

### [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

从零设计产品页面，或统一多个页面的配色、字体和组件风格。

设计系统 Skill。按所用编码助手安装，检索设计建议需要 Python 3。 [使用指南](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#installation)

### [Impeccable](https://github.com/pbakaus/impeccable)

已有可运行页面，需要指出哪里难读、层次混乱，再有针对性地修改。

界面评审与打磨 Skill。在项目中安装并初始化，先用 `critique` 评审，再用 `polish` 打磨。 [使用指南](https://impeccable.style/docs)

### [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance)

实现弹窗、动画等浏览器功能时，选择目标浏览器支持的 CSS 或 Web API。

Web 平台技能集。命令行需要 Node.js 22 或以上，可用 `search` 查主题，再用 `retrieve` 读具体指南。 [使用指南](https://developer.chrome.com/docs/modern-web-guidance)

### [Playwright CLI](https://github.com/microsoft/playwright-cli)

改完网页后，在桌面和手机宽度下重走一次用户操作。改筛选就选一个主题，核对留下了哪些条目；改布局就用同一视口测量两个页面的宽度，发现差异时留截图。

浏览器自动化命令行工具，附可选的 Agent 技能。需要 Node.js 20 或以上、可用浏览器和可访问的测试页面。 [技能说明](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/tools/skills/playwright-cli/SKILL.md)

### [ego-browser](https://github.com/citrolabs/ego-lite)

需要接着自己在浏览器里做到一半的事时，选 ego-browser。例如，你在 ego lite 中登录后台并打开报表，交给 Agent 从多个标签页提取数据、核对差异，再由你查看原页。要反复验证同一套网页操作，优先选 Playwright CLI。

人和 Agent 共用的 Chromium 浏览器。需在 macOS 或 Windows 上安装 ego lite，Agent 须能在同一台电脑上运行 `ego-browser skill` 读取当前版本的用法。 [技能说明](https://github.com/citrolabs/ego-lite/blob/main/skills/ego-browser/SKILL.md)

## 文档与知识库

### [Jina AI Reader](https://jina.ai/)

拿到公开网页链接，想总结文章、对比几份技术文档或整理知识库时，用 Reader 把网页正文转成 Markdown。需要登录或操作页面时，优先用 ego-browser。

在完整网址前加上 `https://r.jina.ai/`，例如 [https://r.jina.ai/https://example.com/](https://r.jina.ai/https://example.com/)。 [使用指南](https://jina.ai/reader/)

### [MarkItDown](https://github.com/microsoft/markitdown)

要总结报告、比较两版演示稿，或把资料整理进知识库时，先提取成 Markdown。关键数字和复杂表格回到原件核对。

Python 转换工具，按文件格式安装依赖。处理幻灯片可安装 `markitdown[pptx]`，运行 `markitdown slides.pptx -o slides.md`。扫描页需另做文字识别。 [使用指南](https://github.com/microsoft/markitdown#usage)

### [Graphify](https://github.com/Graphify-Labs/graphify)

面对陌生代码库，追踪模块依赖，生成可反复查询的知识图谱。

命令行工具与 Agent Skill。读取本地项目生成图谱；文档的语义分析还需助手模型或 API 密钥。 [使用指南](https://docs.graphify.com/quickstart)

## 工作流编排与项目管理

### [RAGFlow](https://github.com/infiniflow/ragflow)

把一批文档接入持续使用的问答流程，让读者能从回答追溯到原文。

检索增强生成平台。需要可访问的服务、已导入的资料和配置好的模型。 [使用指南](https://github.com/infiniflow/ragflow/blob/HEAD/docs/quickstart.mdx)

### [Plane](https://github.com/makeplane/plane)

团队要持续跟踪问题、负责人和迭代进度，并在共享工作区中更新任务。

项目管理平台。使用云端或自托管工作区，写入任务需要相应的项目权限。 [使用指南](https://github.com/makeplane/plane#-installation)

## 图表绘制

### [Archify](https://github.com/tt-a1i/archify)

把架构、学习路线或计划做成可点开探索的 HTML 导览，让读者自行浏览细节。

交互图解 Skill。在支持的 Agent 中加载完整技能包，生成的 HTML 可用浏览器打开。 [使用指南](https://github.com/tt-a1i/archify/blob/HEAD/archify/SKILL.md)

### [Diagram Design](https://github.com/cathrynlavery/diagram-design)

为文章或演示制作一张可直接使用的流程图、对比图或架构图，并匹配品牌风格。

制图 Skill。在兼容的 Agent 中加载完整技能包，输出内含 SVG 的独立 HTML 文件。 [使用指南](https://github.com/cathrynlavery/diagram-design/blob/HEAD/skills/diagram-design/SKILL.md)

## 资源导航 {#resource-directories}

### [Awesome](https://github.com/sindresorhus/awesome)

已有工具都不合适，或想了解一个陌生技术领域时，从这里找专题清单，筛选候选项目。

用浏览器打开[分类目录](https://github.com/sindresorhus/awesome#contents)，按平台、语言或开发方向进入专题清单。比如要找前端性能分析工具，先从前端开发分类找性能相关清单，再到候选项目的仓库核对支持的浏览器、近期维护情况和许可证。选出最匹配的 1～3 个，附项目链接和取舍理由。
