/* 简导航 · 交互逻辑 */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const els = {
    collectionGrid: $("#collectionGrid"),
    categoryTabs: $("#categoryTabs"),
    directoryContent: $("#directoryContent"),
    resultCount: $("#resultCount"),
    emptyState: $("#emptyState"),
    searchInput: $("#searchInput"),
    searchGo: $("#searchGo"),
    hotTags: $("#hotTags"),
    themeToggle: $("#themeToggle"),
    toast: $("#toast"),
    header: $(".site-header"),
    sideList: $("#sideList"),
    sideTotal: $("#sideTotal")
  };

  let activeCategory = "all";
  let query = "";
  let toastTimer;

  /* ---------- 工具函数 ---------- */
  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function highlight(text, q) {
    const safe = esc(text);
    if (!q) return safe;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      return safe.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
    } catch (_) {
      return safe;
    }
  }

  // 用 SVG data URI 作为站点图标，避免依赖外部资源（离线也能显示）
  function favicon(site) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" rx="12" fill="${site.color}"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-size="24">${site.icon}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1800);
  }

  /* ---------- 渲染：精选合集 ---------- */
  function renderCollections() {
    els.collectionGrid.innerHTML = COLLECTIONS.map((c) => `
      <article class="collection-card" style="--accent:${c.color}" data-cat="${c.category}" tabindex="0" role="link" aria-label="查看${esc(c.title)}">
        <div class="cc-glow"></div>
        <div class="cc-icon">${c.emoji}</div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.desc)}</p>
        <div class="cc-foot">
          <span class="cc-tag">${esc(c.title)} · ${esc(c.tag || "")}</span>
          <span class="cc-arrow" aria-hidden="true">→</span>
        </div>
      </article>
    `).join("");

    // 为合集卡片补充站点数量标签（来自数据）
    $$(".collection-card", els.collectionGrid).forEach((card) => {
      const cat = CATEGORIES.find((c) => c.id === card.dataset.cat);
      const tag = $(".cc-tag", card);
      const meta = COLLECTIONS.find((c) => c.category === card.dataset.cat);
      if (cat) tag.textContent = `${cat.name} · ${meta.tag || (cat.sites.length + " 个站点")}`;
    });

    $$(".collection-card", els.collectionGrid).forEach((card) => {
      const go = () => {
        activeCategory = card.dataset.cat;
        query = "";
        els.searchInput.value = "";
        renderTabs();
        renderDirectory();
        $("#directory").scrollIntoView({ behavior: "smooth" });
      };
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
  }

  /* ---------- 渲染：分类标签 ---------- */
  function renderTabs() {
    const all = [{ id: "all", name: "全部", emoji: "✨", color: "#6366f1" }, ...CATEGORIES];
    els.categoryTabs.innerHTML = all.map((c) => `
      <button class="cat-tab ${activeCategory === c.id ? "active" : ""}" style="--accent:${c.color}"
              data-cat="${c.id}" role="tab" aria-selected="${activeCategory === c.id}">
        <span class="tab-emoji">${c.emoji}</span>${esc(c.name)}
      </button>
    `).join("");

    $$(".cat-tab", els.categoryTabs).forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCategory = tab.dataset.cat;
        renderTabs();
        renderDirectory();
      });
    });
  }

  /* ---------- 渲染：左侧分类导航 ---------- */
  function renderSideNav() {
    if (!els.sideList) return;
    const total = CATEGORIES.reduce((s, c) => s + c.sites.length, 0);
    if (els.sideTotal) els.sideTotal.textContent = total;

    const items = [
      `<a class="side-link top-link" href="#top" data-target="top"><span class="side-emoji">🏠</span>首页 / 搜索</a>`,
      ...CATEGORIES.map((c) => `
        <a class="side-link" href="#cat-${c.id}" data-target="${c.id}">
          <span class="side-emoji">${c.emoji}</span>${esc(c.name)}
          <span class="side-count">${c.sites.length}</span>
        </a>`),
      `<a class="side-link" href="#features" data-target="features"><span class="side-emoji">💡</span>关于简导航</a>`
    ];
    els.sideList.innerHTML = items.join("");

    $$(".side-link", els.sideList).forEach((link) => {
      link.addEventListener("click", (e) => {
        const target = link.dataset.target;
        // 点击分类时，重置搜索与筛选，确保目标分类可见
        if (CATEGORIES.some((c) => c.id === target)) {
          e.preventDefault();
          query = "";
          els.searchInput.value = "";
          activeCategory = "all";
          renderTabs();
          renderDirectory();
          setActiveSideLink(target);
          requestAnimationFrame(() => {
            const el = document.getElementById(`cat-${target}`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          history.replaceState(null, "", `#cat-${target}`);
        } else {
          setActiveSideLink(target);
        }
      });
    });
  }

  function setActiveSideLink(target) {
    if (!els.sideList) return;
    $$(".side-link", els.sideList).forEach((l) => l.classList.toggle("active", l.dataset.target === target));
  }

  // 滚动高亮：根据视口位置自动点亮当前分类
  function updateSideOnScroll() {
    if (!els.sideList || window.innerWidth < 1100) return;
    const blocks = $$(".cat-block");
    if (!blocks.length) return;
    const line = 160; // 视口顶部往下 160px 作为判定线
    let current = "top";
    for (const b of blocks) {
      if (b.getBoundingClientRect().top <= line) current = b.id.replace("cat-", "");
    }
    // 已滚过所有分类到底部区域
    const features = $("#features");
    if (features && features.getBoundingClientRect().top <= line) current = "features";
    setActiveSideLink(current);
  }

  /* ---------- 渲染：目录 ---------- */
  function matches(site, q) {
    if (!q) return true;
    const hay = [site.name, site.desc, site.url, (site.tags || []).join(" ")].join(" ").toLowerCase();
    return hay.includes(q.toLowerCase());
  }

  function siteCardHTML(site) {
    return `
      <a class="site-card" style="--accent:${site.color}" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer" title="${esc(site.desc)}">
        <span class="site-favicon"><img src="${favicon(site)}" width="26" height="26" alt="" /></span>
        <span class="site-info">
          <span class="site-name">${highlight(site.name, query)} <span class="ext">↗</span></span>
          <span class="site-desc">${highlight(site.desc, query)}</span>
          <span class="site-tags">${(site.tags || []).slice(0, 3).map((t) => `<span class="site-tag">${esc(t)}</span>`).join("")}</span>
        </span>
      </a>`;
  }

  function renderDirectory() {
    const q = query.trim();
    const cats = CATEGORIES.map((cat) => {
      if (activeCategory !== "all" && activeCategory !== cat.id) return null;
      const sites = cat.sites.filter((s) => matches(s, q));
      return sites.length ? { ...cat, sites } : null;
    }).filter(Boolean);

    const total = cats.reduce((sum, c) => sum + c.sites.length, 0);
    els.resultCount.textContent = q || activeCategory !== "all" ? `找到 ${total} 个网站` : `共 ${CATEGORIES.reduce((s, c) => s + c.sites.length, 0)} 个精选站点`;

    els.directoryContent.innerHTML = cats.map((cat) => `
      <div class="cat-block" id="cat-${cat.id}" style="--accent:${cat.color}">
        <div class="cat-block-head">
          <span class="cat-block-icon">${cat.emoji}</span>
          <span class="cat-block-title">${esc(cat.name)} <span class="cat-block-count">${cat.sites.length}</span></span>
          <span class="cat-block-desc">${esc(cat.desc)}</span>
        </div>
        <div class="site-grid">${cat.sites.map(siteCardHTML).join("")}</div>
      </div>
    `).join("");

    els.emptyState.hidden = total > 0;
  }

  /* ---------- 搜索 ---------- */
  function doSearch(value) {
    query = (value !== undefined ? value : els.searchInput.value).trim();
    activeCategory = "all";
    renderTabs();
    renderDirectory();
    $("#directory").scrollIntoView({ behavior: "smooth" });
  }

  els.searchGo.addEventListener("click", () => doSearch());
  els.searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });
  els.searchInput.addEventListener("input", () => {
    // 输入时实时过滤，但不滚动页面
    query = els.searchInput.value.trim();
    activeCategory = "all";
    renderTabs();
    renderDirectory();
  });

  $$(".tag", els.hotTags).forEach((btn) => {
    btn.addEventListener("click", () => {
      els.searchInput.value = btn.dataset.q;
      doSearch(btn.dataset.q);
    });
  });

  /* ---------- 主题 ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("jd-theme", theme); } catch (_) {}
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f1117" : "#6366f1");
  }

  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("jd-theme"); } catch (_) {}
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }
  })();

  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "已切换到夜间模式 🌙" : "已切换到日间模式 ☀️");
  });

  /* ---------- 键盘快捷键 ---------- */
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA";
    if (e.key === "/" && !typing) {
      e.preventDefault();
      els.searchInput.focus();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (e.key === "Escape" && document.activeElement === els.searchInput) {
      els.searchInput.value = "";
      query = "";
      renderTabs();
      renderDirectory();
      els.searchInput.blur();
    }
  });

  /* ---------- 滚动时头部样式 + 左侧高亮 ---------- */
  let scrollTick = false;
  window.addEventListener("scroll", () => {
    els.header.classList.toggle("scrolled", window.scrollY > 8);
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(() => { updateSideOnScroll(); scrollTick = false; });
    }
  }, { passive: true });

  /* ---------- 初始化 ---------- */
  renderCollections();
  renderTabs();
  renderDirectory();
  renderSideNav();
  updateSideOnScroll();
})();
