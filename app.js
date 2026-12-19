(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const VIEWS = ["inicio", "conocimientos", "proyectos", "contacto"];
  const THEMES = ["graphite", "gruvbox", "nord"];
  const THEME_STORAGE_KEY = "ender_portfolio_theme";
  let currentView = "inicio";
  let currentTheme = "graphite";
  let greetingIndex = 0;
  let thoughtIndex = 0;
  let callPhraseIndex = 0;
  let activeSkillFilter = "all";
  let selectedSkillName = null;

  // Índice plano de habilidades para búsquedas rápidas (`info <tech>`)
  const allSkills = [];
  (cfg.skillCategories || []).forEach((cat) => {
    cat.items.forEach((item) => {
      allSkills.push({
        ...item,
        categoryId: cat.id,
        categoryLabel: cat.label
      });
    });
  });

  // Elementos principales
  const wsButtons = document.querySelectorAll(".ws-btn");
  const viewPanels = document.querySelectorAll("[data-view-panel]");
  const windowPathEl = document.getElementById("window-path");
  const promptUserEl = document.getElementById("prompt-user");
  const promptDirEl = document.getElementById("prompt-dir");
  const kernelEl = document.getElementById("meta-kernel");
  const clockEl = document.getElementById("clock");
  const themeBtn = document.getElementById("theme-btn");
  const themeLabelEl = document.getElementById("theme-label");

  const skillFiltersEl = document.getElementById("skill-filters");
  const skillsLegendEl = document.getElementById("skills-legend");
  const skillsGroupsEl = document.getElementById("skills-groups");
  const inspectorNameEl = document.getElementById("inspector-name");
  const inspectorTierEl = document.getElementById("inspector-tier");
  const inspectorCatEl = document.getElementById("inspector-cat");
  const inspectorDescEl = document.getElementById("inspector-desc");
  const inspectorUsesEl = document.getElementById("inspector-uses");

  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const cmdOutput = document.getElementById("cmd-output");

  const tuxWaveBtn = document.getElementById("tux-wave-btn");
  const tuxWaveBubble = document.getElementById("tux-wave-bubble");
  const tuxTypeBtn = document.getElementById("tux-type-btn");
  const typingStatus = document.getElementById("typing-status");
  const tuxThoughtBubble = document.getElementById("tux-thought-bubble");
  const tuxCallBtn = document.getElementById("tux-call-btn");
  const tuxCallBubble = document.getElementById("tux-call-bubble");
  const tuxReadBtn = document.getElementById("tux-read-btn");
  const tuxReadBubble = document.getElementById("tux-read-bubble");

  const projectListEl = document.getElementById("project-list");
  const codeViewerEl = document.getElementById("code-viewer");
  const viewerBackBtn = document.getElementById("viewer-back");
  const viewerCopyBtn = document.getElementById("viewer-copy");
  const viewerGhLink = document.getElementById("viewer-gh");
  const viewerPathEl = document.getElementById("viewer-path");
  const viewerTabsEl = document.getElementById("viewer-tabs");
  const viewerContentEl = document.getElementById("viewer-content");
  let currentViewerText = "";

  // ---------------------------------------------------------------------------
  // 1. Poblar contenido desde config.js
  // ---------------------------------------------------------------------------
  function hydrateProfile() {
    document.title = `~/${cfg.handle} — ${cfg.name}`;
    promptUserEl.textContent = cfg.handle;
    kernelEl.textContent = cfg.kernelLabel;

    document.getElementById("profile-name").textContent = cfg.name;
    document.getElementById("profile-role").textContent = cfg.role;
    document.getElementById("profile-bio").textContent = cfg.bio;
    document.getElementById("skills-sub").textContent = cfg.skillsSubtitle;
    document.getElementById("projects-sub").textContent = cfg.projectsSubtitle;
    document.getElementById("contact-note").textContent = cfg.contactNote;

    // Ficha neofetch
    const specsEl = document.getElementById("sys-specs");
    specsEl.innerHTML = "";
    cfg.specs.forEach(({ key, value }) => {
      const dt = document.createElement("dt");
      dt.textContent = key;
      const dd = document.createElement("dd");
      dd.textContent = value;
      specsEl.append(dt, dd);
    });

    // Stack rápido en inicio (al hacer clic salta a conocimientos con esa tech)
    const stackEl = document.getElementById("stack-list");
    stackEl.innerHTML = "";
    cfg.stack.forEach((item) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stack-item-btn";
      btn.textContent = item;
      btn.addEventListener("click", () => {
        const match = findSkill(item);
        activeSkillFilter = "all";
        setView("conocimientos", { keepOutput: true });
        renderSkillFilters();
        if (match) {
          selectSkill(match.name);
        } else {
          renderSkillGroups();
        }
      });
      li.appendChild(btn);
      stackEl.appendChild(li);
    });

    // Conocimientos
    if (allSkills.length > 0) {
      selectedSkillName = allSkills[0].name;
      renderSkillsLegend();
      renderSkillFilters();
      renderSkillGroups();
      updateInspector(allSkills[0]);
    }

    // Proyectos
    projectListEl.innerHTML = "";
    cfg.projects.forEach((project) => {
      const li = document.createElement("li");
      li.className = "project-item";

      const info = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "project-name";
      title.textContent = project.name;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;

      const tags = document.createElement("div");
      tags.className = "project-tags";
      project.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = `#${tag.toLowerCase()}`;
        tags.appendChild(span);
      });

      info.append(title, desc, tags);

      const links = document.createElement("div");
      links.className = "project-links";
      if (project.folder && project.files && project.files.length) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "ver código";
        btn.addEventListener("click", () => openProjectViewer(project));
        links.appendChild(btn);
      } else if (project.codeUrl) {
        const a = document.createElement("a");
        a.href = project.codeUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "código";
        links.appendChild(a);
      }
      if (project.demoUrl) {
        const a = document.createElement("a");
        a.href = project.demoUrl;
        if (project.demoUrl.startsWith("http")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = "demo ↗";
        links.appendChild(a);
      }
      if (!project.folder && !project.codeUrl && !project.demoUrl && project.status) {
        const status = document.createElement("span");
        status.className = "project-status";
        status.textContent = project.status;
        links.appendChild(status);
      }

      li.append(info, links);
      projectListEl.appendChild(li);
    });

    // Contacto
    const contactListEl = document.getElementById("contact-list");
    contactListEl.innerHTML = "";
    cfg.contacts.forEach((item) => {
      const li = document.createElement("li");
      li.className = "contact-row";

      const left = document.createElement("div");
      left.className = "contact-left";

      const key = document.createElement("span");
      key.className = "contact-key";
      key.textContent = item.key;

      const val = document.createElement(item.href ? "a" : "span");
      val.className = "contact-val";
      val.textContent = item.label;
      if (item.href) {
        val.href = item.href;
        if (!item.href.startsWith("mailto:")) {
          val.target = "_blank";
          val.rel = "noopener noreferrer";
        }
      }

      left.append(key, val);
      li.appendChild(left);

      if (item.copyValue) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "contact-copy";
        copyBtn.textContent = "copiar";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(item.copyValue);
            copyBtn.textContent = "copiado ✓";
            copyBtn.classList.add("is-copied");
            setTimeout(() => {
              copyBtn.textContent = "copiar";
              copyBtn.classList.remove("is-copied");
            }, 1800);
          } catch {
            copyBtn.textContent = item.copyValue;
          }
        });
        li.appendChild(copyBtn);
      }

      contactListEl.appendChild(li);
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Vista de conocimientos (filtros + visor `$ info`)
  // ---------------------------------------------------------------------------
  function findSkill(query) {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return (
      allSkills.find((s) => s.name.toLowerCase() === q) ||
      allSkills.find((s) => s.name.toLowerCase().includes(q)) ||
      null
    );
  }

  function renderSkillFilters() {
    skillFiltersEl.innerHTML = "";
    const filters = [
      { id: "all", label: "todo" },
      ...(cfg.skillCategories || []).map((c) => ({ id: c.id, label: c.label }))
    ];

    filters.forEach((filter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "filter-btn";
      btn.textContent = filter.label;
      const active = activeSkillFilter === filter.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));

      btn.addEventListener("click", () => {
        activeSkillFilter = filter.id;
        renderSkillFilters();
        renderSkillGroups();

        // Si la skill seleccionada no está en el filtro actual, selecciona la primera visible
        const visibleCats = getVisibleCategories();
        const visibleItems = visibleCats.flatMap((c) => c.items);
        if (visibleItems.length && !visibleItems.some((i) => i.name === selectedSkillName)) {
          selectSkill(visibleItems[0].name);
        }
      });

      skillFiltersEl.appendChild(btn);
    });
  }

  function getVisibleCategories() {
    const cats = cfg.skillCategories || [];
    if (activeSkillFilter === "all") return cats;
    return cats.filter((c) => c.id === activeSkillFilter);
  }

  function renderSkillGroups() {
    const visibleCats = getVisibleCategories();
    skillsGroupsEl.innerHTML = "";
    skillsGroupsEl.classList.toggle("is-single", visibleCats.length === 1);

    visibleCats.forEach((cat) => {
      const section = document.createElement("section");
      section.className = "skill-group";

      const head = document.createElement("div");
      head.className = "skill-group-head";

      const title = document.createElement("h3");
      title.className = "skill-group-title";
      title.textContent = cat.label;

      const count = document.createElement("span");
      count.className = "skill-group-count";
      count.textContent = `${cat.items.length} pkgs`;

      head.append(title, count);

      const chips = document.createElement("div");
      chips.className = "skill-chips";

      cat.items.forEach((item) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "skill-chip";
        if (item.core) chip.classList.add("is-core");
        if (item.name === selectedSkillName) chip.classList.add("is-selected");

        const dot = document.createElement("span");
        dot.className = "skill-dot";
        dot.setAttribute("aria-hidden", "true");

        const text = document.createElement("span");
        text.textContent = item.name;

        chip.append(dot, text);
        chip.addEventListener("click", () => selectSkill(item.name));
        chips.appendChild(chip);
      });

      section.append(head, chips);
      skillsGroupsEl.appendChild(section);
    });
  }

  function triggerTuxReadFlip() {
    if (!tuxReadBtn) return;
    tuxReadBtn.classList.remove("is-flipping");
    void tuxReadBtn.offsetWidth;
    tuxReadBtn.classList.add("is-flipping");
  }

  function selectSkill(skillName) {
    const found = findSkill(skillName);
    if (!found) return;
    selectedSkillName = found.name;
    renderSkillGroups();
    updateInspector(found);
    triggerTuxReadFlip();
  }

  function renderSkillsLegend() {
    if (!skillsLegendEl) return;
    const total = allSkills.length;
    const coreCount = allSkills.filter((s) => s.core).length;
    const extraCount = total - coreCount;
    skillsLegendEl.innerHTML =
      `<span class="legend-item"><span class="legend-dot is-core" aria-hidden="true"></span>principal (${coreCount})</span>` +
      `<span class="legend-item"><span class="legend-dot" aria-hidden="true"></span>complementario (${extraCount})</span>` +
      `<span class="legend-item">· ${total} pkgs instalados</span>`;
  }

  function updateInspector(skill) {
    inspectorNameEl.textContent = skill.name.toLowerCase();
    inspectorCatEl.textContent = `~/${skill.categoryLabel}`;
    inspectorDescEl.textContent = skill.desc;

    if (tuxReadBubble) {
      tuxReadBubble.textContent = `${skill.name}_`;
    }

    if (inspectorTierEl) {
      inspectorTierEl.textContent = skill.core ? "principal" : "complementario";
      inspectorTierEl.classList.toggle("is-core", Boolean(skill.core));
    }

    if (inspectorUsesEl) {
      inspectorUsesEl.innerHTML = "";
      if (skill.uses && skill.uses.length) {
        const label = document.createElement("span");
        label.className = "inspector-uses-label";
        label.textContent = "uso:";
        inspectorUsesEl.appendChild(label);

        skill.uses.forEach((use) => {
          const span = document.createElement("span");
          span.className = "inspector-use-tag";
          span.textContent = use;
          inspectorUsesEl.appendChild(span);
        });
        inspectorUsesEl.hidden = false;
      } else {
        inspectorUsesEl.hidden = true;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 2b. Visor de código integrado para los proyectos del repositorio
  // ---------------------------------------------------------------------------
  function closeProjectViewer() {
    if (!codeViewerEl) return;
    codeViewerEl.hidden = true;
    projectListEl.hidden = false;
  }

  async function loadProjectFile(project, filePath) {
    const fullPath = `${project.folder}/${filePath}`;
    viewerPathEl.textContent = fullPath;
    viewerContentEl.textContent = "cargando...";
    currentViewerText = "";

    if (viewerGhLink) {
      if (cfg.githubRepo) {
        viewerGhLink.href = `https://github.com/${cfg.githubRepo}/blob/main/${fullPath}`;
        viewerGhLink.hidden = false;
      } else {
        viewerGhLink.hidden = true;
      }
    }

    viewerTabsEl.querySelectorAll(".viewer-tab").forEach((tab) => {
      const active = tab.dataset.file === filePath;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    try {
      const resp = await fetch(fullPath, { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const text = await resp.text();
      currentViewerText = text;
      viewerContentEl.textContent = text;
    } catch {
      viewerContentEl.textContent =
        `No se pudo cargar ${fullPath}.\nAbre la página desde un servidor HTTP local (ej. python3 -m http.server) o GitHub Pages.`;
    }
  }

  function openProjectViewer(project) {
    projectListEl.hidden = true;
    codeViewerEl.hidden = false;
    viewerTabsEl.innerHTML = "";

    project.files.forEach((filePath, idx) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = "viewer-tab";
      tab.dataset.file = filePath;
      tab.textContent = filePath;
      tab.setAttribute("aria-selected", String(idx === 0));
      tab.addEventListener("click", () => loadProjectFile(project, filePath));
      viewerTabsEl.appendChild(tab);
    });

    loadProjectFile(project, project.files[0]);
  }

  if (viewerBackBtn) {
    viewerBackBtn.addEventListener("click", closeProjectViewer);
  }

  if (viewerCopyBtn) {
    viewerCopyBtn.addEventListener("click", async () => {
      if (!currentViewerText) return;
      try {
        await navigator.clipboard.writeText(currentViewerText);
        viewerCopyBtn.textContent = "copiado ✓";
        viewerCopyBtn.classList.add("is-copied");
        setTimeout(() => {
          viewerCopyBtn.textContent = "copiar";
          viewerCopyBtn.classList.remove("is-copied");
        }, 1600);
      } catch {
        viewerCopyBtn.textContent = "error";
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 2c. Selector de paleta oscura estilo Linux (graphite / gruvbox / nord)
  // ---------------------------------------------------------------------------
  function setTheme(name) {
    const next = THEMES.includes(name) ? name : "graphite";
    currentTheme = next;
    if (next === "graphite") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", next);
    }
    if (themeLabelEl) themeLabelEl.textContent = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignora si el almacenamiento está restringido
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const idx = THEMES.indexOf(currentTheme);
      setTheme(THEMES[(idx + 1) % THEMES.length]);
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Navegación entre vistas (pestañas, teclado [1-4], hash)
  // ---------------------------------------------------------------------------
  function setView(viewName, { updateHash = true, keepOutput = false } = {}) {
    if (!VIEWS.includes(viewName)) return;
    currentView = viewName;

    if (viewName !== "proyectos") {
      closeProjectViewer();
    }

    if (!keepOutput) {
      hideOutput();
    }

    wsButtons.forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    viewPanels.forEach((panel) => {
      const active = panel.dataset.viewPanel === viewName;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });

    const dir = viewName === "inicio" ? "~" : `~/${viewName}`;
    windowPathEl.textContent = `${cfg.handle}@${cfg.host}: ~/${viewName}`;
    promptDirEl.textContent = dir;

    if (updateHash) {
      history.replaceState(null, "", `#${viewName}`);
    }
  }

  wsButtons.forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.jump));
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable;

    if (event.key === "Escape") {
      hideOutput();
      terminalInput.blur();
      return;
    }

    if (isTyping) return;

    if (event.key === "1") setView("inicio");
    if (event.key === "2") setView("conocimientos");
    if (event.key === "3") setView("proyectos");
    if (event.key === "4") setView("contacto");
    if (event.key === "/") {
      event.preventDefault();
      terminalInput.focus();
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Interacciones con Tux
  // ---------------------------------------------------------------------------
  if (tuxWaveBtn) {
    tuxWaveBtn.addEventListener("click", () => {
      const greetings = cfg.tuxGreetings && cfg.tuxGreetings.length
        ? cfg.tuxGreetings
        : ["hola_"];
      greetingIndex = (greetingIndex + 1) % greetings.length;
      tuxWaveBubble.textContent = greetings[greetingIndex];

      tuxWaveBtn.classList.remove("is-waving-now");
      void tuxWaveBtn.offsetWidth;
      tuxWaveBtn.classList.add("is-waving-now");
    });
  }

  function nextProjectThought() {
    if (!tuxThoughtBubble) return;
    const thoughts = cfg.tuxProjectThoughts && cfg.tuxProjectThoughts.length
      ? cfg.tuxProjectThoughts
      : ["def solve(x):"];
    thoughtIndex = (thoughtIndex + 1) % thoughts.length;
    tuxThoughtBubble.classList.add("is-fading");
    setTimeout(() => {
      tuxThoughtBubble.textContent = thoughts[thoughtIndex];
      tuxThoughtBubble.classList.remove("is-fading");
    }, 160);
  }

  if (tuxTypeBtn) {
    tuxTypeBtn.addEventListener("click", () => {
      const turbo = tuxTypeBtn.classList.toggle("is-turbo");
      typingStatus.textContent = turbo ? "compilando rápido..." : "coding...";
      nextProjectThought();
    });
  }

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (tuxThoughtBubble && !prefersReducedMotion) {
    setInterval(() => {
      if (currentView === "proyectos") {
        nextProjectThought();
      }
    }, 3400);
  }

  if (tuxReadBtn) {
    tuxReadBtn.addEventListener("click", () => {
      const visibleItems = getVisibleCategories().flatMap((c) => c.items);
      if (!visibleItems.length) return;
      const currentIdx = visibleItems.findIndex((i) => i.name === selectedSkillName);
      const nextItem = visibleItems[(currentIdx + 1) % visibleItems.length];
      selectSkill(nextItem.name);
    });
  }

  if (tuxCallBtn) {
    tuxCallBtn.addEventListener("click", () => {
      const phrases = cfg.tuxCallPhrases && cfg.tuxCallPhrases.length
        ? cfg.tuxCallPhrases
        : ["en línea_"];
      callPhraseIndex = (callPhraseIndex + 1) % phrases.length;
      tuxCallBubble.textContent = phrases[callPhraseIndex];

      tuxCallBtn.classList.remove("is-ringing");
      void tuxCallBtn.offsetWidth;
      tuxCallBtn.classList.add("is-ringing");
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Terminal inferior opcional
  // ---------------------------------------------------------------------------
  function showOutput(lines) {
    cmdOutput.innerHTML = lines;
    cmdOutput.hidden = false;
  }

  function hideOutput() {
    cmdOutput.hidden = true;
    cmdOutput.innerHTML = "";
  }

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = terminalInput.value.trim();
    terminalInput.value = "";
    if (!raw) return;

    const cmd = raw.toLowerCase();

    if (cmd === "clear" || cmd === "cls") {
      hideOutput();
      return;
    }

    if (cmd === "help" || cmd === "?") {
      showOutput(
        `<span class="out-green">comandos disponibles:</span>\n` +
        `  <span class="out-accent">inicio</span>         ir a inicio (Tux saludando)\n` +
        `  <span class="out-accent">conocimientos</span>  ver lenguajes, frameworks y Docker\n` +
        `  <span class="out-accent">proyectos</span>      ver proyectos y visor de código (Tux tecleando)\n` +
        `  <span class="out-accent">demos</span>          listar las 4 demos interactivas\n` +
        `  <span class="out-accent">info &lt;tech&gt;</span>    detalle de una tecnología (ej. info c, info java, info docker)\n` +
        `  <span class="out-accent">theme [paleta]</span> cambiar paleta oscura (graphite | gruvbox | nord)\n` +
        `  <span class="out-accent">neofetch</span>       resumen del sistema\n` +
        `  <span class="out-accent">contacto</span>       abrir enlaces de contacto\n` +
        `  <span class="out-accent">clear</span>          limpiar esta salida`
      );
      return;
    }

    if (cmd === "demos") {
      const lines = cfg.projects
        .filter((p) => p.demoUrl)
        .map((p) => `  <span class="out-accent">${escapeHtml(p.name)}</span> → ${escapeHtml(p.demoUrl)}`)
        .join("\n");
      showOutput(
        `<span class="out-green">demos interactivas listas (ábrelas desde proyectos o con 'demo &lt;nombre&gt;'):</span>\n${lines}`
      );
      return;
    }

    if (cmd.startsWith("demo ")) {
      const target = raw.slice(5).trim().toLowerCase();
      const match = cfg.projects.find((p) => p.name.toLowerCase().includes(target));
      if (match && match.demoUrl) {
        window.location.href = match.demoUrl;
        return;
      }
      showOutput(
        `demo: no encontré '${escapeHtml(target)}'. Prueba: <span class="out-accent">demo desk-manager</span>, <span class="out-accent">demo pulse-api</span>, <span class="out-accent">demo sys-scan</span> o <span class="out-accent">demo service-hub</span>.`
      );
      return;
    }

    if (cmd === "theme" || cmd.startsWith("theme ")) {
      const arg = cmd.slice(5).trim();
      if (!arg) {
        const next = THEMES[(THEMES.indexOf(currentTheme) + 1) % THEMES.length];
        setTheme(next);
        showOutput(`paleta cambiada a <span class="out-accent">${next}</span> (disponibles: ${THEMES.join(" · ")})`);
        return;
      }
      if (THEMES.includes(arg)) {
        setTheme(arg);
        showOutput(`paleta activa: <span class="out-accent">${arg}</span>`);
      } else {
        showOutput(`theme: paleta desconocida '${escapeHtml(arg)}'. Usa: <span class="out-accent">${THEMES.join(" | ")}</span>`);
      }
      return;
    }

    if (cmd === "inicio" || cmd === "home" || cmd === "cd" || cmd === "cd ~") {
      setView("inicio");
      hideOutput();
      return;
    }

    if (
      cmd === "conocimientos" ||
      cmd === "skills" ||
      cmd === "stack" ||
      cmd === "pkg" ||
      cmd === "cd conocimientos"
    ) {
      setView("conocimientos");
      hideOutput();
      return;
    }

    if (cmd === "proyectos" || cmd === "ls" || cmd === "cd proyectos") {
      setView("proyectos");
      hideOutput();
      return;
    }

    if (cmd === "contacto" || cmd === "contact" || cmd === "cd contacto") {
      setView("contacto");
      hideOutput();
      return;
    }

    if (cmd.startsWith("info ") || cmd.startsWith("man ")) {
      const query = raw.slice(raw.indexOf(" ") + 1).trim();
      const match = findSkill(query);
      if (match) {
        activeSkillFilter = "all";
        setView("conocimientos", { keepOutput: true });
        renderSkillFilters();
        selectSkill(match.name);
        showOutput(
          `<span class="out-green">${escapeHtml(match.name)}</span> <span class="out-accent">[~/${escapeHtml(match.categoryLabel)}]</span>\n` +
          `  ${escapeHtml(match.desc)}`
        );
      } else {
        showOutput(
          `info: no encontré '${escapeHtml(query)}'. Prueba con <span class="out-accent">info c++</span>, <span class="out-accent">info python</span>, <span class="out-accent">info tkinter</span> o <span class="out-accent">info docker</span>.`
        );
      }
      return;
    }

    if (cmd === "whoami") {
      showOutput(
        `<span class="out-green">${escapeHtml(cfg.name)}</span> — ${escapeHtml(cfg.role)}\n` +
        `stack: ${escapeHtml(cfg.stack.join(" · "))}`
      );
      return;
    }

    if (cmd === "tux" || cmd === "neofetch") {
      const specsText = cfg.specs
        .map((s) => `  <span class="out-accent">${escapeHtml(s.key)}:</span> ${escapeHtml(s.value)}`)
        .join("\n");
      showOutput(
        `<span class="out-green">   .--.     ${escapeHtml(cfg.handle)}@${escapeHtml(cfg.host)}</span>\n` +
        `<span class="out-green">  |o_o |</span>    paleta: <span class="out-accent">${escapeHtml(currentTheme)}</span>\n` +
        `<span class="out-green">  |:_/ |</span>    proyectos: ${cfg.projects.length} (todos con demo)\n` +
        `${specsText}`
      );
      return;
    }

    showOutput(
      `bash: ${escapeHtml(raw)}: comando no encontrado. Escribe <span class="out-accent">help</span> para ver opciones.`
    );
  });

  // ---------------------------------------------------------------------------
  // 6. Reloj minimalista en la barra superior
  // ---------------------------------------------------------------------------
  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hh}:${mm}`;
    clockEl.dateTime = now.toISOString();
  }

  // Inicializar
  let savedTheme = "graphite";
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "graphite";
  } catch {
    savedTheme = "graphite";
  }
  setTheme(savedTheme);
  hydrateProfile();
  updateClock();
  setInterval(updateClock, 15000);

  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (VIEWS.includes(initialHash)) {
    setView(initialHash, { updateHash: false });
  } else {
    setView("inicio", { updateHash: false });
  }
})();
