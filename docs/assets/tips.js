(() => {
  const library = document.querySelector(".library");
  const chinese = document.documentElement.lang === "zh-CN";
  const theme = document.createElement("label");
  theme.className = "theme-control";
  const caption = document.createElement("span");
  caption.textContent = chinese ? "外观" : "Theme";
  const themeSelect = document.createElement("select");
  for (const [value, title] of [["system", chinese ? "跟随系统" : "System"], ["light", chinese ? "浅色" : "Light"], ["dark", chinese ? "深色" : "Dark"]]) themeSelect.add(new Option(title, value));
  themeSelect.value = window.tipsTheme?.get() || "system";
  themeSelect.addEventListener("change", () => window.tipsTheme?.set(themeSelect.value));
  theme.append(caption, themeSelect);
  library?.querySelector(".site-nav")?.append(theme);
  const labels = chinese ? {
    topic: "主题", level: "难度", allTopics: "全部主题", allLevels: "全部难度",
    beginner: "入门", advanced: "进阶", details: "查看用法",
    prompt: "可复制用法", copy: "复制提示词", copied: "已复制",
    failed: "复制失败，请选中提示词手动复制。",
    empty: "没有符合条件的技巧。试试调整筛选。",
    count: count => count + " 条技巧",
  } : {
    topic: "Topic", level: "Difficulty", allTopics: "All topics", allLevels: "All levels",
    beginner: "Beginner", advanced: "Advanced", details: "View instructions",
    prompt: "Copyable prompt:", copy: "Copy prompt", copied: "Copied",
    failed: "Copy failed. Select the prompt text to copy it manually.",
    empty: "No tips match. Try adjusting the filters.",
    count: count => count + (count === 1 ? " tip" : " tips"),
  };

  const toolsPage = !!library.querySelector('.site-nav a[aria-current="page"][href^="skills"]');
  if (toolsPage) {
    labels.topic = chinese ? "分类" : "Category";
    labels.allTopics = chinese ? "全部分类" : "All categories";
    labels.empty = chinese ? "没有符合条件的工具。" : "No tools match.";
    labels.count = count => chinese ? count + " 个工具" : count + (count === 1 ? " tool" : " tools");
  }

  const playbook = !!library.querySelector("#setup");
  if (playbook) {
    labels.copy = chinese ? "复制内容" : "Copy";
    labels.details = chinese ? "查看内容" : "View details";
    labels.count = count => chinese ? count + " 项" : count + (count === 1 ? " item" : " items");
    labels.empty = chinese ? "没有符合条件的条目。" : "No matching items.";
    labels.failed = chinese ? "请手动复制展开的内容。" : "Select the expanded text to copy it.";
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildToolCard(heading, parts) {
    const source = heading.querySelector("a[href]");
    const [summary, ...instructions] = parts;
    if (!source || !summary || !instructions.length) return null;

    const card = element("article", "tip-card");
    card.id = heading.id;
    const description = summary.cloneNode(true);
    description.classList.add("tip-summary");
    const details = element("details", "tip-details");
    details.append(element("summary", "", labels.details), ...instructions.map(node => node.cloneNode(true)));
    card.append(element("h3", "", heading.textContent), description, details);

    const actions = element("div", "tip-actions");
    const link = element("a", "tip-copy", chinese ? "访问项目 ↗" : "Visit project ↗");
    link.href = source.href;
    link.setAttribute("aria-label", link.textContent + " " + source.textContent);
    actions.append(link);
    addShareLink(actions, card);
    card.append(actions);
    return card;
  }

  function buildTipCard(heading, parts) {
    const [difficulty, ...body] = parts;
    const level = Object.keys(levels).find(key => levels[key] === difficulty?.textContent.trim());
    if (!level) return null;

    const items = body.flatMap(node => Array.from(node.querySelectorAll("li")));
    const promptItem = items.find(item => item.querySelector("strong")?.textContent.trim() === labels.prompt);
    const prompt = playbook
      ? body.find(node => node.matches("pre") || node.querySelector("pre"))?.textContent.trim()
      : promptItem?.textContent.trim().slice(labels.prompt.length).trim()
      .replace(/^[:：]\s*/, "")
      .replace(/^(?:「(.*)」|“(.*)”)$/s, "$1$2");

    const card = element("article", "tip-card");
    card.dataset.level = level;
    card.id = heading.id;
    const title = heading.cloneNode(true);
    title.removeAttribute("id");
    card.append(element("span", "tip-tag", levels[level]), title);

    const description = items.find(item => item !== promptItem && !item.querySelector("strong"));
    if (description) {
      const text = description.textContent.trim();
      const firstSentence = text.match(/^.+?(?:[。！？]|[.!?](?=\s|$))/)?.[0] ?? text;
      card.append(element("p", "tip-summary", firstSentence));
    }

    const details = element("details", "tip-details");
    details.append(element("summary", "", labels.details), ...body.map(node => node.cloneNode(true)));
    card.append(details);

    const actions = element("div", "tip-actions");
    card.append(actions);
    if (prompt) {
      const button = element("button", "tip-copy");
      button.type = "button";
      const icon = element("span", "tip-copy-icon");
      icon.setAttribute("aria-hidden", "true");
      const buttonText = element("span", "", labels.copy);
      button.append(icon, buttonText);

      const status = element("span", "tip-status sr-only");
      status.setAttribute("role", "status");
      actions.append(button, status);


      button.addEventListener("click", async () => {
        status.textContent = "";
        try {
          await navigator.clipboard.writeText(prompt);
          button.dataset.copied = "";
          buttonText.textContent = labels.copied;
          status.classList.add("sr-only");
          status.textContent = labels.copied;
        } catch {
          delete button.dataset.copied;
          buttonText.textContent = labels.copy;
          status.classList.remove("sr-only");
          status.textContent = labels.failed;
          details.open = true;
        }
      });
    }
    addShareLink(actions, card);
    return card;
  }

  function addShareLink(actions, card) {
    const link = element("a", "tip-share", chinese ? "复制链接" : "Copy link");
    link.href = "#" + encodeURIComponent(card.id);
    link.setAttribute("aria-live", "polite");
    actions.append(link);
    let reset;
    link.addEventListener("click", async event => {
      event.preventDefault();
      const url = new URL(link.href);
      url.search = "";
      try {
        await navigator.clipboard.writeText(url.href);
        link.textContent = chinese ? "链接已复制" : "Link copied";
        clearTimeout(reset);
        reset = setTimeout(() => {
          link.textContent = chinese ? "复制链接" : "Copy link";
        }, 1800);
      } catch {
        window.prompt(chinese ? "请复制卡片链接" : "Copy this link", url.href);
      }
    });
  }

  function buildTopic(heading) {
    const nodes = [heading];
    for (let node = heading.nextElementSibling; node && node.tagName !== "H2"; node = node.nextElementSibling) {
      nodes.push(node);
    }

    const grid = element("div", "tip-grid");
    const starts = nodes.flatMap((node, index) => node.tagName === "H3" ? [index] : []);
    if (starts[0] !== 1) return null;
    const buildCard = toolsPage ? buildToolCard : buildTipCard;
    const cards = starts.map((start, index) => buildCard(nodes[start], nodes.slice(start + 1, starts[index + 1])));
    if (cards.some(card => !card)) return null;

    grid.append(...cards);
    const section = element("section", "tip-topic");
    section.append(heading.cloneNode(true), grid);
    return { heading, nodes, section, cards };
  }

  function addFilter(container, name, options) {
    const label = element("label", "", name);
    const select = element("select", "");
    for (const [value, title] of options) select.add(new Option(title, value));
    label.append(select);
    container.append(label);
    return select;
  }

  const levels = { beginner: labels.beginner, advanced: labels.advanced };
  const allHeadings = Array.from(library.querySelectorAll(":scope > h2"));
  const keys = toolsPage || playbook ? allHeadings.map(heading => heading.id) : ["requirements", "context", "output", "workflow", "learning", "evaluation"];
  const headings = allHeadings.filter(heading => keys.includes(heading.id));
  if (!headings.length || headings.length !== keys.length) return;
  const topics = headings.map(buildTopic);
  if (topics.some(topic => !topic)) return;

  const controls = element("div", "tip-filters");
  const topicFilter = addFilter(controls, labels.topic, [
    ["", labels.allTopics],
    ...headings.map(heading => [heading.id, heading.textContent.trim()]),
  ]);
  const levelFilter = toolsPage ? null : addFilter(controls, labels.level, [["", labels.allLevels], ...Object.entries(levels)]);
  const results = element("p", "tip-results");
  results.setAttribute("role", "status");
  controls.append(results);

  const empty = element("p", "tip-empty", labels.empty);
  headings[0].before(controls, empty);
  const toc = controls.previousElementSibling;
  if (toc?.matches("ul") && Array.from(toc.querySelectorAll("a")).every(link => keys.includes(link.hash.slice(1)))) {
    toc.hidden = true;
  }
  const index = element("nav", "tip-index");
  index.id = "tip-index";
  const indexTitle = playbook ? (chinese ? "规范索引" : "Playbook index") : toolsPage
    ? (chinese ? "工具索引" : "Tool index")
    : (chinese ? "技巧索引" : "Tip index");
  index.setAttribute("aria-label", indexTitle);
  const buttons = element("div", "index-topics");
  index.append(element("h2", "", indexTitle), buttons);
  controls.before(index);
  for (const { heading, nodes, section, cards } of topics) {
    const toggle = element("button", "", heading.textContent.trim());
    toggle.type = "button";
    toggle.append(element("span", "", cards.length));
    const list = element("ul", "index-links");
    list.id = "index-" + heading.id;
    list.hidden = true;
    toggle.setAttribute("aria-controls", list.id);
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      const expand = list.hidden;
      for (const button of buttons.children) {
        const active = expand && button === toggle;
        button.setAttribute("aria-expanded", String(active));
        document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
      }
    });
    for (const card of cards) {
      const item = element("li", "");
      const link = element("a", "", card.querySelector("h3").textContent);
      link.href = "#" + card.id;
      link.addEventListener("click", event => {
        if (link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
          event.preventDefault();
          locate();
        }
      });
      item.append(link);
      list.append(item);
    }
    buttons.append(toggle);
    index.append(list);
    const back = element("a", "index-back", chinese ? "返回索引 ↑" : "Back to index ↑");
    back.href = "#tip-index";
    section.querySelector("h2").after(back);
    heading.before(section);
    nodes.forEach(node => node.remove());
  }

  function filter() {
    let total = 0;
    for (const { heading, section, cards } of topics) {
      const matchesTopic = !topicFilter.value || topicFilter.value === heading.id;
      let visible = 0;
      for (const card of cards) {
        card.hidden = !(matchesTopic && (!levelFilter?.value || levelFilter.value === card.dataset.level));
        if (!card.hidden) visible++;
      }
      section.hidden = !visible;
      total += visible;
    }
    results.textContent = labels.count(total);
    empty.hidden = !!total;
  }

  controls.addEventListener("change", filter);
  filter();
  const language = library.querySelector(".language-link");
  function locate() {
    const target = document.getElementById(location.hash.slice(1)) || document.querySelector(":target");
    const card = target?.closest(".tip-card");
    if (language) language.hash = card?.id || (target === index ? index.id : "");
    if (!card) {
      if (target && keys.includes(target.id)) target.scrollIntoView();
      return;
    }
    if (card.hidden || card.closest(".tip-topic").hidden) {
      topicFilter.value = "";
      if (levelFilter) levelFilter.value = "";
      filter();
    }
    card.scrollIntoView({ block: "center" });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const highlight = { boxShadow: "0 0 0 3px var(--accent)", backgroundColor: "var(--accent-soft)" };
    card.animate(reduced ? [highlight, highlight] : [{}, highlight, {}], {
      duration: reduced ? 1800 : 850,
      iterations: reduced ? 1 : 2,
      easing: "ease-in-out"
    });
  }
  window.addEventListener("hashchange", locate);
  window.addEventListener("load", () => requestAnimationFrame(locate), { once: true });
})();
