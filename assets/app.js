(function () {
  "use strict";
  const D = window.GUIDE_DATA;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const main = $("#main");
  const sideNav = $("#sideNav");
  const sidebar = $("#sidebar");

  const ICONS = {
    home: '<path d="M3 10.8 12 3l9 7.8"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5-4.8 2 2.2-5z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.6 2.6 0 1 1 4.2 2c-1.1.8-1.8 1.4-1.8 2.8"/><path d="M12 17.8h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19a2 2 0 0 1 2-2h14"/><path d="M8 7.5h7M8 11.5h5"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.5"/><path d="M12 8.5v7M9.8 11.2h4.4M9.8 13.5h4.4"/>',
    cards: '<rect x="5" y="4" width="12" height="16" rx="1.7" transform="rotate(-8 11 12)"/><rect x="8" y="4" width="12" height="16" rx="1.7" transform="rotate(6 14 12)"/><path d="m13.8 7.8.7 1.6 1.6.4-1.2 1.2.1 1.7-1.5-.8-1.6.7.2-1.7-1.1-1.3 1.7-.3z"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20v-1.5A4.5 4.5 0 0 1 8 14h2a4.5 4.5 0 0 1 4.5 4.5V20"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.8M17.5 14.5a4.3 4.3 0 0 1 3 4V20"/>',
    thread: '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 6h7.2M6 8.4v7.2A2.4 2.4 0 0 0 8.4 18h7.2"/>',
    crown: '<path d="m3 8 5 4 4-7 4 7 5-4-2 11H5z"/><path d="M6 21h12"/>',
    spark: '<path d="M12 2.8c.6 5.8 3.4 8.6 9.2 9.2-5.8.6-8.6 3.4-9.2 9.2-.6-5.8-3.4-8.6-9.2-9.2 5.8-.6 8.6-3.4 9.2-9.2Z"/>',
    abc: '<path d="M4 6h16M4 12h10M4 18h16"/><path d="M17.5 9.5 20 12l-2.5 2.5"/>',
    bookmark: '<path d="M6 3.5h12v18L12 17l-6 4.5z"/>',
    info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.5M12 7.4h.01"/>',
    search: '<circle cx="10.8" cy="10.8" r="7"/><path d="m16.2 16.2 4.8 4.8"/>',
    menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    star: '<path d="m12 3 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 3 1.1-6.3L2.9 9.6l6.3-.9z"/>',
    starFill: '<path d="m12 3 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 3 1.1-6.3L2.9 9.6l6.3-.9z" fill="currentColor"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.5 4 5.5 4 9s-1.3 6.5-4 9c-2.7-2.5-4-5.5-4-9s1.3-6.5 4-9Z"/>'
  };
  const icon = (name, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.book}</svg>`;

  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s = "") => String(s).toLowerCase().replace(/\s+/g, "");
  const plain = (html = "") => { const t = document.createElement("div"); t.innerHTML = html; return t.textContent || ""; };
  const byId = new Map(D.articles.map((a) => [a.id, a]));
  const articleHref = (a) => `#/article/${a.id}`;
  const KIND_ICON = { basics: "book", resource: "coin", character: "people", event: "thread", ending: "crown", shop: "spark" };
  const KIND_COLOR = { basics: "ink", resource: "teal", character: "wine", event: "copper", ending: "gold", shop: "violet" };
  const GRADE_NAME = { all: "全部品级", gold: "黄金", silver: "白银", bronze: "青铜", stone: "岩石" };
  const GRADE_ORDER = ["gold", "silver", "bronze", "stone"];
  const CARD_TYPE_NAME = { all: "通用解", lust: "纵欲", luxury: "奢靡", conquest: "征服", kill: "杀戮" };
  const CARD_TYPE_GLYPH = { all: "✧", lust: "❖", luxury: "✦", conquest: "⚔", kill: "☠" };

  // ── 我的速查：只写本机 localStorage ───────────────────────
  const STORE_KEY = "sultan-guide:my:v1";
  let storageOK = true;
  const store = { favs: [], read: [], recent: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (raw && typeof raw === "object") {
      for (const k of ["favs", "read", "recent"]) if (Array.isArray(raw[k])) store[k] = raw[k].filter((id) => byId.has(id)).slice(0, 50);
    }
    localStorage.setItem(STORE_KEY + ":test", "1");
    localStorage.removeItem(STORE_KEY + ":test");
  } catch (e) { storageOK = false; }
  const saveStore = () => { if (!storageOK) return; try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { storageOK = false; } };
  const isFav = (id) => store.favs.includes(id);
  const isRead = (id) => store.read.includes(id);
  function toggleFav(id) {
    const i = store.favs.indexOf(id);
    if (i >= 0) store.favs.splice(i, 1); else store.favs.unshift(id);
    saveStore();
    $$(`[data-fav="${id}"]`).forEach((b) => {
      const on = isFav(id);
      b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on));
      b.innerHTML = `${icon(on ? "starFill" : "star")}<span>${on ? "已收藏" : "收藏"}</span>`;
    });
    toast(isFav(id) ? "已加入我的速查" : "已取消收藏");
  }
  function toggleRead(id) {
    const i = store.read.indexOf(id);
    if (i >= 0) store.read.splice(i, 1); else store.read.unshift(id);
    saveStore();
    $$(`[data-read="${id}"]`).forEach((b) => {
      const on = isRead(id);
      b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on));
      b.innerHTML = `${icon("check")}<span>${on ? "已读" : "标为已读"}</span>`;
    });
    toast(isRead(id) ? "已标记为读完" : "已取消已读标记");
  }
  function recordRecent(id) { store.recent = [id, ...store.recent.filter((x) => x !== id)].slice(0, 8); saveStore(); }
  let toastTimer = null;
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("is-on"); clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 1900);
  }

  // ── 搜索索引 ─────────────────────────────────────────────
  const docs = [];
  const addDoc = (doc) => {
    doc.nTitle = norm(doc.title); doc.nAliases = doc.aliases.map(norm); doc.nSummary = norm(doc.summary); doc.nBody = norm(plain(doc.plain)); doc.nTags = (doc.tags || []).map(norm);
    doc.hay = [doc.nTitle, ...doc.nAliases, doc.nSummary, doc.nBody, ...doc.nTags].join(" ");
    docs.push(doc);
  };
  for (const a of D.articles) addDoc({
    type: "article", kind: a.kind, ref: a.id, href: articleHref(a), title: a.title, subtitle: a.subtitle || "", summary: a.summary,
    aliases: a.aliases || [], tags: [a.group || "", ...(a.tags || [])], kindLabel: D.kinds[a.kind].label,
    plain: [a.summary, ...a.facts.map((f) => f[1]), ...a.sections.map((s) => s[1])].join(" ")
  });
  for (const m of D.cards.methods) addDoc({
    type: "card", kind: "card", ref: m.id, href: `#/cards?focus=${encodeURIComponent(m.id)}`, title: m.title,
    subtitle: `${CARD_TYPE_NAME[m.type]} · ${m.grades.includes("all") ? "任意品级" : m.grades.map((g) => GRADE_NAME[g]).join(" / ")}`,
    summary: m.summary, aliases: [], tags: ["消卡", CARD_TYPE_NAME[m.type], ...m.grades.map((g) => GRADE_NAME[g])], kindLabel: "消卡", plain: m.body
  });
  for (const p of D.problems) addDoc({
    type: "problem", kind: "problem", ref: p.id, href: `#/problems?focus=${encodeURIComponent(p.id)}`, title: p.title, subtitle: p.question,
    summary: p.title, aliases: [...(p.chips || []), "卡住了"], tags: ["可能存在的问题", ...(p.chips || [])], kindLabel: "可能存在的问题", plain: p.question + " " + p.body
  });
  D.glossary.forEach((g, i) => addDoc({
    type: "glossary", kind: "glossary", ref: `glossary-${i}`, href: `#/glossary?focus=${encodeURIComponent(g.term)}`, title: g.term, subtitle: "术语",
    summary: g.def, aliases: g.aliases || [], tags: ["术语"], kindLabel: "术语", plain: g.def
  }));

  function runSearch(q, limit = 99) {
    const q0 = q.trim().toLowerCase();
    if (!q0) return [];
    const tokens = q0.split(/\s+/).map(norm).filter(Boolean), phrase = norm(q0), hits = [];
    for (const d of docs) {
      let score = 0, ok = true;
      for (const t of tokens) {
        if (!d.hay.includes(t)) { ok = false; break; }
        if (d.nTitle === t) score += 180; else if (d.nTitle.startsWith(t)) score += 105; else if (d.nTitle.includes(t)) score += 68;
        if (d.nAliases.includes(t)) score += 58; else if (d.nAliases.some((a) => a.includes(t))) score += 40;
        if (d.nTags.includes(t)) score += 18;
        if (d.nSummary.includes(t)) score += 20;
        if (d.nBody.includes(t)) score += 7;
      }
      if (!ok) continue;
      if (d.nTitle.includes(phrase)) score += 45;
      if (d.type === "article" && d.kind !== "character") score += 3;
      hits.push({ doc: d, score });
    }
    if (!hits.length) {
      // 口语问句兜底：从问句里找找标题、别名或问题标签，而不是要求整句逐字出现。
      for (const d of docs) {
        let score = 0;
        for (const term of [d.nTitle, ...d.nAliases, ...d.nTags]) {
          if (term.length >= 2 && phrase.includes(term)) score += 12 + term.length * 6;
        }
        if (score) hits.push({ doc: d, score });
      }
    }
    return hits.sort((a, b) => b.score - a.score || a.doc.title.length - b.doc.title.length).slice(0, limit);
  }
  function snippetFor(doc, q) {
    const raw = doc.summary + " · " + plain(doc.plain);
    const first = q.trim().split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length)[0] || "";
    let idx = raw.toLowerCase().indexOf(first.toLowerCase()); if (idx < 0) idx = 0;
    let start = Math.max(0, idx - 34), end = Math.min(raw.length, start + 112);
    if (start > 0) start = raw.indexOf(" ", start - 1) + 1 || start;
    let text = (start > 0 ? "…" : "") + raw.slice(start, end) + (end < raw.length ? "…" : "");
    text = esc(text);
    for (const term of [...new Set(q.trim().split(/\s+/).filter(Boolean))].sort((a, b) => b.length - a.length)) {
      try { text = text.replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), (m) => `<mark>${m}</mark>`); } catch (e) { /* ignore */ }
    }
    return text;
  }
  function searchHit(doc, q) {
    return `<a class="search-hit" href="${doc.href}">
      <span class="search-hit-top"><span class="hit-kind">${esc(doc.kindLabel)}</span><strong>${esc(doc.title)}</strong><span class="hit-arrow">${icon("arrow")}</span></span>
      <span class="hit-sub">${esc(doc.subtitle || "")}</span><span class="hit-snippet">${snippetFor(doc, q)}</span></a>`;
  }

  // ── 导航与路由 ───────────────────────────────────────────
  const navGroups = [
    { label: "开始", items: [
      { label: "首页", href: "#/home", icon: "home", nav: "home" },
      { label: "快速上手", href: "#/route", icon: "compass", nav: "route" },
      { label: "可能存在的问题", href: "#/problems", icon: "help", nav: "problems" }
    ] },
    { label: "查阅", items: [
      { label: "规则与基础", href: "#/browse/basics", icon: "book", nav: "kind:basics" },
      { label: "资源与养成", href: "#/browse/resource", icon: "coin", nav: "kind:resource" },
      { label: "消卡速查", href: "#/cards", icon: "cards", nav: "cards", tag: "速查" },
      { label: "人物图鉴", href: "#/browse/character", icon: "people", nav: "kind:character" },
      { label: "支线事件", href: "#/browse/event", icon: "thread", nav: "kind:event" },
      { label: "结局路线", href: "#/browse/ending", icon: "crown", nav: "kind:ending" },
      { label: "命运商店", href: "#/browse/shop", icon: "spark", nav: "kind:shop" },
      { label: "术语表", href: "#/glossary", icon: "abc", nav: "glossary" }
    ] },
    { label: "我的", items: [
      { label: "我的速查", href: "#/my", icon: "bookmark", nav: "my" }
    ] }
  ];
  function buildNav(active = "") {
    if (!sideNav) return;
    sideNav.innerHTML = navGroups.map((g) => `<div class="nav-group"><div class="nav-group-label">${g.label}</div>${g.items.map((it) => `<a class="nav-link ${active === it.nav ? "is-active" : ""}" href="${it.href}" ${active === it.nav ? 'aria-current="page"' : ""}>${icon(it.icon)}<span>${it.label}</span>${it.tag ? `<em>${it.tag}</em>` : ""}</a>`).join("")}</div>`).join("");
  }
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "") || "home";
    const qi = raw.indexOf("?");
    const path = qi >= 0 ? raw.slice(0, qi) : raw;
    const query = qi >= 0 ? raw.slice(qi + 1) : "";
    return { path, parts: path.split("/").filter(Boolean).map((x) => decodeURIComponent(x)), params: new URLSearchParams(query) };
  }
  function refLabel(ref) {
    if (ref === "cards") return "消卡速查";
    if (ref.startsWith("card-")) return `${CARD_TYPE_NAME[ref.slice(5)] || "卡牌"}速查`;
    const a = byId.get(ref); return a ? a.title : ref;
  }
  function refLink(ref) {
    if (ref === "cards") return "#/cards";
    if (ref.startsWith("card-")) return `#/cards?type=${ref.slice(5)}`;
    return `#/article/${ref}`;
  }
  function relatedHTML(refs = [], title = "相关条目") {
    const valid = [...new Set(refs || [])].filter((r) => r === "cards" || r.startsWith("card-") || byId.has(r));
    if (!valid.length) return "";
    return `<section class="related-block"><div class="eyebrow">${title}</div><div class="related-grid">${valid.map((r) => {
      const a = byId.get(r);
      const label = a ? ((D.kinds[a.kind] || {}).label || "条目") : (r === "cards" || r.startsWith("card-") ? "消卡" : "");
      return `<a class="related-link" href="${refLink(r)}"><span class="related-arrow">${icon("arrow")}</span><span><strong>${esc(refLabel(r))}</strong><small>${esc(label)}</small></span></a>`;
    }).join("")}</div></section>`;
  }
  function figureHTML(media, extraClass = "") {
    if (!media) return "";
    const caption = [media.caption, media.credit].filter(Boolean).join(" · ");
    return `<figure class="article-figure ${extraClass}">
      <button class="zoom-image" type="button" data-zoom="${esc(media.src)}" data-zoom-alt="${esc(media.alt)}" data-zoom-caption="${esc(caption)}" aria-label="放大查看：${esc(media.alt)}">
        <img src="${esc(media.src)}" alt="${esc(media.alt)}" decoding="async">
      </button>
      <figcaption><span>${esc(media.caption || "")}</span>${media.credit ? `<small>${esc(media.credit)}</small>` : ""}</figcaption>
    </figure>`;
  }
  function articleCard(a) {
    return `<a class="entry-card kind-${a.kind}" href="${articleHref(a)}">
      <div class="entry-card-top"><span class="eyebrow">${esc(a.group || (D.kinds[a.kind] || {}).label || "")}</span><span class="tiny-arrow">${icon("arrow")}</span></div>
      <h2>${esc(a.title)}</h2><p class="entry-sub">${esc(a.subtitle || "")}</p><p class="entry-summary">${esc(a.summary)}</p>
      ${(a.aliases || []).length ? `<div class="entry-aliases">也搜：${esc(a.aliases.slice(0, 4).join(" · "))}</div>` : ""}</a>`;
  }

  // ── 首页 ─────────────────────────────────────────────────
  function renderHome() {
    const countChar = D.articles.filter((a) => a.kind === "character").length;
    const quick = [["p-no-money", "缺金币"], ["p-stuck-card", "卡折不掉"], ["p-suspicion", "猜忌太多"], ["p-whom-to-grow", "不知道养谁"], ["p-ending", "不知道怎么走结局"], ["p-recruit", "想招某个队友"]];
    const heroCards = Object.values(D.cards.types).map((t) => `<a class="hero-card" href="#/cards?type=${t.id}"><img src="assets/img/card-${t.id}.webp" alt="${esc(t.name)}卡卡面" width="94" height="204" loading="eager" decoding="async"><span>${esc(t.name)}</span></a>`).join("");
    return `<div class="page home-page">
      <section class="hero"><div class="hero-copy">
        <div class="eyebrow gold">规则 · 资源 · 人物 · 支线 · 消卡 · 结局</div>
        <h1>《苏丹的游戏》<br><em>攻略手册</em></h1>
        <p class="hero-lede">规则、资源、人物、支线、消卡和结局，按类别整理。每个条目列出结论、条件、步骤和注意事项。</p>
        <div class="hero-actions"><button class="search-cta" type="button" data-open-search>${icon("search")}<span>搜人物、支线、卡牌或问题</span><kbd>/</kbd></button></div>
        <div class="hero-stats"><span><b>${countChar}</b> 位人物</span><span><b>${D.cards.methods.length}</b> 条消卡思路</span><span><b>${D.articles.filter((a) => a.kind === "ending").length}</b> 个结局</span><span><b>${D.glossary.length}</b> 个术语</span></div>
      </div><div class="hero-art"><figure class="hero-frame"><img src="assets/img/game-header.webp" alt="《苏丹的游戏》官方主视觉：苏丹与游戏标题" width="460" height="215"></figure><div class="hero-cards" aria-label="四类苏丹卡">${heroCards}</div></div></section>

      <section class="section-block"><div class="section-head"><div><h2>可能存在的问题</h2></div><div class="rule-line"></div></div>
        <div class="quick-problems">${quick.map(([id, label]) => `<a class="quick-chip" href="#/problems?focus=${id}"><span class="chip-dot"></span>${label}${icon("arrow")}</a>`).join("")}</div></section>

      <section class="section-block"><div class="section-head"><div><h2>按类别查</h2></div><div class="rule-line"></div></div><div class="browse-grid">
        ${Object.entries(D.kinds).map(([kind, k]) => `<a class="browse-tile tone-${KIND_COLOR[kind]}" href="#/browse/${kind}">${icon(KIND_ICON[kind])}<div><h3>${k.plural}</h3><p>${k.blurb}</p><small>${D.articles.filter((a) => a.kind === kind).length} 个条目</small></div><span class="tile-arrow">${icon("arrow")}</span></a>`).join("")}
        <a class="browse-tile tone-crimson" href="#/cards">${icon("cards")}<div><h3>消卡速查</h3><p>按卡的类型和品质筛选；条件、代价和后果放在一起。</p><small>${D.cards.methods.length} 条思路</small></div><span class="tile-arrow">${icon("arrow")}</span></a>
        <a class="browse-tile tone-gold" href="#/glossary">${icon("abc")}<div><h3>术语表</h3><p>俺寻思、激情、近卫标签、四种思潮……一句一条。</p><small>${D.glossary.length} 个术语</small></div><span class="tile-arrow">${icon("arrow")}</span></a>
      </div></section>

      <section class="section-block"><div class="section-head"><div><h2>几条容易忽略的规则</h2></div><a class="section-more" href="#/article/tips-memory">查看 12 条基础规则 →</a></div><div class="principles-grid">
        <a class="principle" href="#/article/rule-loop"><span class="principle-no">I</span><h3>每七天抽一张卡</h3><p>抽到的卡开始倒计时，到期未折断即失败。期限显示在主界面上方。</p></a>
        <a class="principle" href="#/article/difficulty"><span class="principle-no">II</span><h3>难度影响容错</h3><p>简单难度可无限回退，普通 10 次，困难 0 次，且期限缩短为 5 天。</p></a>
        <a class="principle" href="#/article/card-clear-principles"><span class="principle-no">III</span><h3>低品质卡更容易处理</h3><p>铜、石征服常出现在浴场的野外事件中；金卡通常要配合具体结局路线安排。</p></a>
        <a class="principle" href="#/article/suspicion"><span class="principle-no">IV</span><h3>猜忌达到三张会触发处死</h3><p>猜忌可以通过治理家业、朝堂请罪、牺牲随从等方式消除，各有代价。</p></a>
      </div></section>
      </div>`;
  }

  // ── 学习路线 ─────────────────────────────────────────────
  function renderRoute() {
    return `<div class="page"><header class="page-header"><div class="eyebrow">快速上手</div><h1>新手快速上手游戏</h1><p class="page-lede">按规则、资源、消卡、队伍和结局前置整理的一条阅读顺序。每一步都能直接进入详细条目，也可以从左侧分类单独查阅。</p></header><div class="route-list">
      ${D.routes.map((r, i) => `<section class="route-step"><div class="route-rail"><span>${r.no}</span>${i < D.routes.length - 1 ? "<i></i>" : ""}</div><div class="route-content"><h2>${esc(r.title)}</h2><p>${esc(r.intro)}</p><div class="route-links">${r.articles.map((ref) => {
        if (ref === "cards") return `<a class="route-link" href="#/cards">${icon("cards")}<span><strong>消卡速查</strong><small>按类型和品质筛选 ${D.cards.methods.length} 条做法</small></span>${icon("arrow")}</a>`;
        const a = byId.get(ref); if (!a) return "";
        return `<a class="route-link" href="${articleHref(a)}">${icon(KIND_ICON[a.kind])}<span><strong>${esc(a.title)}</strong><small>${esc(a.summary)}</small></span>${icon("arrow")}</a>`;
      }).join("")}</div></div></section>`).join("")}
      </div><div class="endcap"><span class="endcap-mark">✦</span><div><h2>进一步查阅</h2><p>右上角可以搜索，左侧可以按分类进入。人物别名和口语问法均已收录。</p><div class="endcap-actions"><button class="btn btn-wine" type="button" data-open-search>${icon("search")}打开搜索</button><a class="btn btn-quiet" href="#/problems">可能存在的问题 ${icon("arrow")}</a></div></div></div></div>`;
  }

  // ── 分类浏览 ─────────────────────────────────────────────
  function renderLibrary(kind, group) {
    const meta = D.kinds[kind];
    if (!meta) return renderNotFound("没有这个分类");
    const all = D.articles.filter((a) => a.kind === kind), groups = [...new Set(all.map((a) => a.group).filter(Boolean))];
    const items = group ? all.filter((a) => a.group === group) : all;
    const banner = kind === "shop" ? {
      src: "assets/img/shop-banner.webp",
      alt: "《苏丹的游戏》命运商店界面：钻石般的友谊、绣娘的报恩、血浓于水、最后的酒肉朋友、被选中的人等项目与对应人物卡。",
      caption: "命运商店里的项目会同时给出效果说明和需要激活的角色。",
      credit: "图片：Steam 商店公开截图"
    } : null;
    const intro = {
      basics: "这一组说明游戏规则、界面和通关条件。",
      resource: "金币、情报、装备、属性、声望与猜忌。各结局路线对资源的要求不同。",
      character: "人物的获取方式、定位与用途。可按身份分组筛选，也可直接搜索别名。",
      event: "容易漏掉或跨很多回合的长线。这里不按固定章节顺序，而是按前因后果放在一起。",
      ending: "各结局的关键人物、道具、卡牌和容易漏掉的门槛。",
      shop: "各命运商店项目的用途和推荐优先级。"
    }[kind];
    return `<div class="page"><header class="page-header library-head"><div class="eyebrow">${esc(meta.plural)}</div><h1>${esc(meta.plural)}</h1><p class="page-lede">${intro}</p><div class="library-count"><b>${items.length}</b> 个条目 ${group ? `<span>/ ${esc(group)}</span>` : ""}</div></header>
      ${banner ? figureHTML(banner, "library-banner") : ""}
      ${groups.length > 1 ? `<div class="filter-row" aria-label="按分组筛选"><a class="filter-chip ${!group ? "is-on" : ""}" href="#/browse/${kind}">全部 <span>${all.length}</span></a>${groups.map((g) => `<a class="filter-chip ${group === g ? "is-on" : ""}" href="#/browse/${kind}?group=${encodeURIComponent(g)}">${esc(g)} <span>${all.filter((a) => a.group === g).length}</span></a>`).join("")}</div>` : ""}
      <div class="entry-grid">${items.map(articleCard).join("")}</div>${!items.length ? `<div class="empty-state"><span>✦</span><p>这里暂时没有条目。</p></div>` : ""}<div class="library-foot"><span>没有找到所需条目：</span><button class="text-select" type="button" data-open-search>用别名或关键词搜索</button></div></div>`;
  }

  function portraitHTML(a) {
    const entry = D.characterPortraits && D.characterPortraits[a.id];
    if (!entry) return "";
    const items = (Array.isArray(entry) ? entry : [entry]).map((item) => ({ ...item, name: item.name || a.title }));
    return `<aside class="article-portrait ${items.length > 1 ? "is-group" : ""}" aria-label="${esc(a.title)}的角色卡">${items.map((item) => `<figure class="portrait-card"><button class="portrait-zoom" type="button" data-zoom="${esc(item.src)}" data-zoom-alt="${esc(item.alt)}" data-zoom-caption="${esc(item.name)} · 角色卡" aria-label="放大查看：${esc(item.alt)}"><img src="${esc(item.src)}" alt="${esc(item.alt)}" width="472" height="1028" decoding="async"></button><figcaption>${esc(item.name)}</figcaption></figure>`).join("")}</aside>`;
  }

  function storyHTML(a) {
    const story = D.characterStories && D.characterStories[a.id];
    if (!story || !story.stages || !story.stages.length) return "";
    let num = 0;
    const stages = story.stages.map((stage) => {
      if (Array.isArray(stage.options)) {
        return `<li class="story-stage story-branch"><div class="story-branch-head"><span>分支</span><strong>${esc(stage.branch)}</strong></div><div class="story-options">${stage.options.map((option) => `<div class="story-option"><span class="story-tag">${esc(option.tag)}</span><strong>${esc(option.title)}</strong><p>${esc(option.note)}</p></div>`).join("")}</div></li>`;
      }
      num += 1;
      return `<li class="story-stage"><span class="story-num">${String(num).padStart(2, "0")}</span><div class="story-body"><span class="story-tag">${esc(stage.tag)}</span><strong>${esc(stage.title)}</strong><p>${esc(stage.note)}</p></div></li>`;
    }).join("");
    return `<figure class="story-map" aria-label="${esc(a.title)}的人物剧情图"><figcaption class="story-caption"><span class="eyebrow">人物线</span><strong>${esc(a.title)}的剧情图</strong><small>按事件顺序从上往下读；每个框只放一个节点，事件时机与选项以游戏内说明为准。</small></figcaption><ol class="story-flow">${stages}</ol></figure>`;
  }

  // ── 文章详情 ─────────────────────────────────────────────
  function renderArticle(id) {
    const a = byId.get(id);
    if (!a) return renderNotFound("没有找到这篇条目");
    recordRecent(id);
    const kind = D.kinds[a.kind] || { label: "条目" }, siblings = D.articles.filter((x) => x.kind === a.kind), idx = siblings.findIndex((x) => x.id === a.id);
    const prev = idx > 0 ? siblings[idx - 1] : null, next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
    const secs = a.sections.map(([title, html], i) => `<section class="prose-section"><div class="prose-heading"><span class="sec-no">${String(i + 1).padStart(2, "0")}</span><h2>${esc(title)}</h2></div><div class="prose-copy">${html}</div></section>`).join("");
    const portrait = portraitHTML(a), story = storyHTML(a);
    return `<div class="page article-page"><div class="breadcrumb"><a href="#/home">首页</a><span>/</span><a href="#/browse/${a.kind}">${esc(kind.label)}</a>${a.group ? `<span>/</span><span>${esc(a.group)}</span>` : ""}</div>
      <header class="article-head ${portrait ? "has-portrait" : ""}"><div class="article-head-copy"><div class="article-kicker"><span class="kind-pill tone-${KIND_COLOR[a.kind]}">${icon(KIND_ICON[a.kind])}${esc(kind.label)}</span><span class="article-group">${esc(a.group || "")}</span></div><h1>${esc(a.title)}</h1><p class="article-sub">${esc(a.subtitle || "")}</p>${(a.aliases || []).length ? `<p class="article-aliases"><span>也搜：</span>${esc(a.aliases.join(" · "))}</p>` : ""}
        <div class="article-actions"><button class="ghost-btn ${isFav(id) ? "is-on" : ""}" type="button" data-fav="${id}" aria-pressed="${isFav(id)}">${icon(isFav(id) ? "starFill" : "star")}<span>${isFav(id) ? "已收藏" : "收藏"}</span></button><button class="ghost-btn ${isRead(id) ? "is-on" : ""}" type="button" data-read="${id}" aria-pressed="${isRead(id)}">${icon("check")}<span>${isRead(id) ? "已读" : "标为已读"}</span></button><span class="save-hint">只保存在这台电脑</span></div></div>${portrait}</header>
      <div class="article-layout"><article class="article-content"><div class="lede-block"><span class="eyebrow">摘要</span><p>${esc(a.summary)}</p></div>${a.facts && a.facts.length ? `<dl class="facts">${a.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}${a.visual ? `<div class="article-visual">${a.visual}</div>` : ""}${figureHTML(a.media)}${story}${secs}${relatedHTML(a.related)}</article>
        <aside class="article-aside"><div class="aside-card"><span class="eyebrow">这一页</span><p>${esc(a.facts && a.facts.length ? a.facts[0][1] : a.summary)}</p><a href="#/browse/${a.kind}">查看全部${esc(kind.plural)} ${icon("arrow")}</a></div>${a.kind === "character" && a.group === "命运商店" ? `<div class="aside-card aside-note"><span class="aside-mark">✦</span><p>不知道先换谁？<br>看 <a href="#/browse/shop">命运商店的优先级</a>。</p></div>` : ""}${a.kind === "ending" ? `<div class="aside-card aside-note"><span class="aside-mark">✦</span><p>还没决定路线？<br>用 <a href="#/article/ending-compare">结局对照表</a> 比较门槛。</p></div>` : ""}</aside></div>
      <nav class="prev-next" aria-label="同分类前后条目">${prev ? `<a class="prev-link" href="${articleHref(prev)}"><small>上一项</small><strong>${esc(prev.title)}</strong></a>` : "<span></span>"}${next ? `<a class="next-link" href="${articleHref(next)}"><small>下一项</small><strong>${esc(next.title)}</strong></a>` : "<span></span>"}</nav></div>`;
  }

  // ── 消卡速查 ─────────────────────────────────────────────
  function renderCards(params) {
    const type = params.get("type") || "all", grade = params.get("grade") || "all", focus = params.get("focus") || "";
    const activeType = CARD_TYPE_NAME[type] ? type : "all", activeGrade = GRADE_NAME[grade] ? grade : "all";
    const list = D.cards.methods.filter((m) => (activeType === "all" || m.type === activeType || m.type === "all") && (activeGrade === "all" || m.grades.includes("all") || m.grades.includes(activeGrade)));
    const typeURL = (t) => `#/cards?type=${t}${activeGrade !== "all" ? `&grade=${activeGrade}` : ""}`;
    const gradeURL = (g) => `#/cards?${activeType !== "all" ? `type=${activeType}` : ""}${activeType !== "all" && g !== "all" ? "&" : ""}${g !== "all" ? `grade=${g}` : ""}` || "#/cards";
    const typed = activeType !== "all" ? D.cards.types[activeType] : null;
    const cardShowcase = Object.values(D.cards.types).map((t) => `<a class="showcase-card tone-${t.id}" href="#/cards?type=${t.id}"><img src="assets/img/card-${t.id}.webp" alt="${esc(t.name)}卡卡面" width="94" height="204" decoding="async"><span>${esc(t.name)}</span></a>`).join("");
    const methodCard = (m) => {
      const tone = m.type === "all" ? "any" : m.type, typeName = m.type === "all" ? "通用解" : D.cards.types[m.type].name;
      const grades = m.grades.includes("all") ? "任意品级" : m.grades.map((g) => GRADE_NAME[g]).join(" / ");
      return `<article class="method-card tone-${tone}" id="method-${m.id}"><div class="method-head"><div class="method-meta"><span class="method-type">${CARD_TYPE_GLYPH[m.type] || "✧"} ${typeName}</span><span class="method-grade">${grades}</span></div><h2>${esc(m.title)}</h2><p class="method-summary">${esc(m.summary)}</p></div><details class="method-details"${focus === m.id ? " open" : ""}><summary>做法与前提 <span>${icon("arrow")}</span></summary><div class="method-body prose-copy">${m.body}${relatedHTML(m.related, "这条思路牵涉")}</div></details></article>`;
    };
    return `<div class="page cards-page"><header class="page-header cards-head"><div class="eyebrow">消卡速查</div><h1>苏丹卡处理速查</h1><p class="page-lede">${D.cards.rule} 可按卡牌类型和品质筛选。</p></header>
      <div class="cards-showcase" aria-label="按卡牌类型筛选">${cardShowcase}</div>
      <div class="cards-filter-panel"><div class="filter-label">类型</div><div class="filter-row">${["all", "lust", "luxury", "conquest", "kill"].map((t) => `<a class="filter-chip card-type-chip ${activeType === t ? "is-on" : ""} tone-${t}" href="${typeURL(t)}">${t !== "all" ? `<b>${CARD_TYPE_GLYPH[t]}</b>` : "✧"} ${t === "all" ? "全部" : CARD_TYPE_NAME[t]}</a>`).join("")}</div>
        <div class="filter-label">品质</div><div class="filter-row">${["all", ...GRADE_ORDER].map((g) => `<a class="filter-chip grade-chip tone-${g} ${activeGrade === g ? "is-on" : ""}" href="${gradeURL(g)}">${g !== "all" ? "<i></i>" : ""}${GRADE_NAME[g]}</a>`).join("")}</div></div>
      ${typed ? `<div class="type-banner tone-${activeType}"><span class="type-glyph">${typed.glyph}</span><div><h2>${typed.name}卡</h2><p>${typed.gist}</p><small>${typed.tip}</small></div></div>` : ""}
      <div class="result-bar"><div><b>${list.length}</b> 条思路 <span class="result-query">${activeType === "all" ? "全部类型" : CARD_TYPE_NAME[activeType]} · ${GRADE_NAME[activeGrade]}</span></div><a href="#/article/card-clear-principles">消卡原则 →</a></div>
      <div class="methods-list">${list.map(methodCard).join("")}</div>${!list.length ? `<div class="empty-state"><span>✦</span><p>这个组合暂时没有收录做法。换一种品质，或选「全部」看看通用解。</p><a class="btn btn-quiet" href="#/cards">清除筛选</a></div>` : ""}
      <div class="cards-foot-note"><span>${icon("info")}</span><p>同一个事件可能同时接受多种品质，且版本更新会改变触发条件。动手前以游戏内事件说明为准；这里先把方向缩到最小。</p></div></div>`;
  }

  // ── 可能存在的问题 / 术语 / 我的 / 搜索 / 说明 ─────────────────────
  function renderProblems(params) {
    const focus = params.get("focus") || "";
    return `<div class="page"><header class="page-header"><div class="eyebrow">可能存在的问题</div><h1>按当前遇到的问题查找</h1><p class="page-lede">问题按当前麻烦分类，条目里有原因、可用解法和注意事项。</p></header><div class="problems-list">
      ${D.problems.map((p, i) => `<details class="problem-card" id="${p.id}"${focus === p.id ? " open" : ""}><summary><span class="problem-no">${String(i + 1).padStart(2, "0")}</span><span class="problem-title"><small>${esc(p.question)}</small><strong>${esc(p.title)}</strong></span><span class="problem-plus">${icon("arrow")}</span></summary><div class="problem-body prose-copy">${p.body}${relatedHTML((p.links || []).map((x) => x === "character" ? "cards" : x), "继续看")}</div></details>`).join("")}</div></div>`;
  }
  function renderGlossary(params) {
    const focus = params.get("focus") || "";
    const items = D.glossary.map((g) => `<article class="glossary-item" data-glossary data-text="${esc(norm([g.term, ...(g.aliases || []), g.def].join(" ")))}"><div class="glossary-term"><h2>${esc(g.term)}</h2>${(g.aliases || []).length ? `<span>${esc(g.aliases.join(" / "))}</span>` : ""}</div><p>${esc(g.def)}</p>${relatedHTML(g.related, "相关")}</article>`).join("");
    return `<div class="page"><header class="page-header"><div class="eyebrow">术语表</div><h1>术语表</h1><p class="page-lede">一句一条。可按词、别名或解释里的字筛选。</p></header><div class="glossary-filter"><label for="glossaryInput">${icon("search")}<input id="glossaryInput" type="search" placeholder="筛选术语，例如：激情、猜忌、俺寻思" value="${esc(focus)}" autocomplete="off"><span id="glossaryCount">${D.glossary.length} 个术语</span></label></div><div class="glossary-list" id="glossaryList">${items}</div><div class="empty-state" id="glossaryEmpty" hidden><span>✦</span><p>没有找到这个词。可以减少输入的字数，或用右上角搜索查正文。</p></div></div>`;
  }
  function myEmpty(text, href, label) { return `<div class="empty-state small"><span>✦</span><p>${text}</p><a class="btn btn-quiet" href="${href}">${label}</a></div>`; }
  function renderMy() {
    const fav = store.favs.map((id) => byId.get(id)).filter(Boolean), recent = store.recent.map((id) => byId.get(id)).filter(Boolean), read = new Set(store.read);
    const list = (arr, empty) => arr.length ? `<div class="my-list">${arr.map((a) => `<a class="my-row" href="${articleHref(a)}"><span class="my-kind">${esc((D.kinds[a.kind] || {}).label || "")}</span><span class="my-main"><strong>${esc(a.title)}</strong><small>${esc(a.subtitle || "")}</small></span>${icon("arrow")}</a>`).join("")}</div>` : empty;
    if (!storageOK) return `<div class="page"><header class="page-header"><div class="eyebrow">我的速查</div><h1>我的速查</h1></header><div class="notice-box"><span>${icon("info")}</span><p>这台设备上的浏览器禁用了本机存储，收藏和最近查看无法保存。搜索和浏览等其他功能不受影响。</p></div></div>`;
    return `<div class="page"><header class="page-header"><div class="eyebrow">我的速查</div><h1>把常看的放在手边</h1><p class="page-lede">收藏、已读和最近查看都只保存在这台电脑的浏览器里。换电脑或清浏览器数据后不会同步。</p></header><div class="my-stats"><div><b>${fav.length}</b><span>收藏</span></div><div><b>${D.articles.filter((a) => read.has(a.id)).length}</b><span>已读</span></div><div><b>${recent.length}</b><span>最近查看</span></div></div>
      <section class="my-section"><div class="section-head"><div><span class="eyebrow">Starred</span><h2>收藏的条目</h2></div></div>${list(fav, myEmpty("还没有收藏。打开任意条目，点「收藏」就会出现在这里。", "#/route", "打开新手快速上手游戏"))}</section>
      <section class="my-section"><div class="section-head"><div><span class="eyebrow">Recently viewed</span><h2>最近查看</h2></div>${recent.length ? `<button class="text-btn" type="button" data-clear="recent">清空最近查看</button>` : ""}</div>${list(recent, myEmpty("最近还没有打开过条目。", "#/browse/character", "看看人物图鉴"))}</section>
      <section class="my-section"><div class="section-head"><div><span class="eyebrow">Read</span><h2>标为已读</h2></div>${read.size ? `<button class="text-btn" type="button" data-clear="read">清空已读标记</button>` : ""}</div>${list(D.articles.filter((a) => read.has(a.id)), myEmpty("还没有标记已读。在文章右上角点「标为已读」，方便下次知道自己查过。", "#/article/tips-memory", "先看必记清单"))}</section></div>`;
  }
  function fullSearchResults(q) {
    if (!q.trim()) return `<div class="search-empty"><span>✦</span><p>输入人物名、卡牌名、关键词或问题标签。</p><div class="suggestion-row">${["梅姬", "俺寻思", "金杀戮", "猜忌", "屠龙"].map((s) => `<a class="filter-chip" href="#/search?q=${encodeURIComponent(s)}">${s}</a>`).join("")}</div></div>`;
    const hits = runSearch(q, 99);
    if (!hits.length) return `<div class="search-empty"><span>✦</span><p>没有找到「${esc(q)}」。换短一点的词试试，或者看看这些：</p><div class="suggestion-row">${["梅姬", "折卡", "猜忌", "金征服", "屠龙"].map((s) => `<a class="filter-chip" href="#/search?q=${encodeURIComponent(s)}">${s}</a>`).join("")}</div></div>`;
    return `<div class="search-page-meta">找到 <b>${hits.length}</b> 条与「${esc(q)}」有关的内容</div><div class="search-page-results">${hits.map((h) => searchHit(h.doc, q)).join("")}</div>`;
  }
  function renderSearch(params) {
    const q = params.get("q") || "";
    return `<div class="page search-page"><header class="page-header"><div class="eyebrow">搜索</div><h1>搜整个手册</h1><form id="searchPageForm" class="search-page-form" role="search"><label>${icon("search")}<input id="searchPageInput" type="search" name="q" value="${esc(q)}" placeholder="人物、支线、卡牌或问题" autocomplete="off" aria-label="搜索手册"><button class="btn btn-wine" type="submit">搜索</button></label></form></header><div id="searchPageResults">${fullSearchResults(q)}</div></div>`;
  }
  function renderAbout() {
    const grouped = {};
    for (const s of D.sources) (grouped[s.type] ||= []).push(s);
    return `<div class="page about-page"><header class="page-header"><div class="eyebrow">资料与校对说明</div><h1>这是一本什么手册</h1><p class="page-lede">它根据一条完整的新手视频整理，但目标不是让你回去看视频。它把内容重新拆开、查错、补全，做成可以直接读的攻略手册。</p></header>
      <div class="about-layout"><div class="about-copy prose-copy"><h2>内容从哪里来</h2><p>主来源是 B 站 UP 主<strong>语山chen</strong> 的《【苏丹的游戏】考研级攻略，新手必看！》。视频发布于 2025 年 5 月 30 日，覆盖玩法与操作、资源、队友、养成、声望、消卡、结局、命运商店和实用技巧。手册沿用它的核心建议与路线判断，同时重新组织了章节。</p><h2>图片与版权</h2><p>本站是<strong>非官方攻略</strong>。游戏画面、角色和美术素材版权归<strong>双头龙工作室（Double Cross）</strong>及发行方 <strong>2P Games</strong> 所有。首页主视觉、界面说明图和命运商店页横幅取自 Steam 商店公开截图与头图；四类苏丹卡卡面从语山chen 视频的公开展示画面中局部截取；人物详情页的 48 张角色卡面来自 BWIKI 苏丹的游戏 Wiki 各角色页面的「无背景」图，都是为了让读者认出角色。人物剧情图根据本站条目和公开资料中的事件名整理，只画关键节点；事件时机、顺序和选项仍以游戏内说明为准。这些素材均用于说明游戏界面与机制，不表示官方认可；如权利方要求，我们会移除对应图片。</p><h2>为什么没有视频时间点</h2><p>你需要的是一个能独立查答案的网站，不是一个跳回视频的目录。因此网站里没有逐条时间戳、没有回看链接，也不展示口播逐字稿。时间点只留在内部校对过程里，对读者没有用处。</p><h2>怎么处理口误和旧版本</h2><p>先按视频的全部内容建立清单，再把同一个人名、卡名、结局名统一成游戏里的写法；明显的听写错误直接改正。视频没讲清但查不到的地方，写「以游戏内说明为准」；视频当时的路线和后续版本不同的地方，双方都保留并注明差异。来自公开资料的补充会标注来源，不混成视频原话。</p><h2>哪些地方要自己再确认</h2><p>游戏会更新，事件条件、数值与别名可能变化；本手册更新于 2026-12-20，主来源视频则更早。重要操作前，请以游戏内事件上的金手指和最新说明为准，尤其是精确的属性阈值、某些角色的版本分支、命运商店解锁条件。手册中的数字用于帮你判断方向，不代替游戏里的实际提示。</p><h2>离线与隐私</h2><p>所有页面、样式和搜索都在本机运行，不请求外部字体、统计脚本或 API；只有点击来源链接时才会离开本站。收藏、已读、最近查看保存在当前浏览器的 localStorage 中，不会上传。</p></div>
        <aside class="about-facts"><div class="aside-card"><span class="eyebrow">这本手册</span><p><b>${D.articles.length}</b> 个条目<br><b>${D.cards.methods.length}</b> 条消卡思路<br><b>${D.glossary.length}</b> 个术语<br><b>${D.sources.length}</b> 个资料来源</p><span class="about-updated">最近整理：${D.meta.updated}</span></div><div class="aside-card aside-note"><span class="aside-mark">✦</span><p>发现说法和游戏实际不一样？<br>以游戏内事件说明为准，把本站当作查路的向导。</p></div></aside></div>
      <section class="source-section"><div class="section-head"><div><span class="eyebrow">Sources</span><h2>来源与核对资料</h2></div></div>${Object.entries(grouped).map(([type, arr]) => `<div class="source-group"><h3>${esc(type)}</h3>${arr.map((s) => `<article class="source-item"><div class="source-item-head"><h4>${esc(s.title)}</h4>${s.author ? `<span>${esc(s.author)}${s.date ? ` · ${esc(s.date)}` : ""}</span>` : ""}</div><p>${esc(s.note)}</p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url)} ${icon("globe")}</a></article>`).join("")}</div>`).join("")}</section></div>`;
  }
  function renderNotFound(msg = "页面不存在") {
    return `<div class="page notfound"><span class="notfound-mark">✦</span><h1>${esc(msg)}</h1><p>链接可能已经失效，或者条目名称有变化。可以通过搜索查找，或返回首页。</p><div class="endcap-actions"><button class="btn btn-wine" type="button" data-open-search>${icon("search")}打开搜索</button><a class="btn btn-quiet" href="#/home">返回首页 ${icon("arrow")}</a></div></div>`;
  }

  // ── 渲染与交互 ───────────────────────────────────────────
  function render() {
    const r = parseRoute();
    closeDrawer();
    let html, active = "", title = D.meta.shortTitle + " · 攻略手册";
    if (!r.parts.length || r.parts[0] === "home") { html = renderHome(); active = "home"; title = "首页 · " + D.meta.shortTitle + " 攻略手册"; }
    else if (r.parts[0] === "route") { html = renderRoute(); active = "route"; title = "新手快速上手游戏 · " + D.meta.shortTitle; }
    else if (r.parts[0] === "problems") { html = renderProblems(r.params); active = "problems"; title = "可能存在的问题 · " + D.meta.shortTitle; }
    else if (r.parts[0] === "browse") { const kind = r.parts[1]; html = renderLibrary(kind, r.params.get("group") || ""); active = "kind:" + kind; title = ((D.kinds[kind] || {}).plural || "分类") + " · " + D.meta.shortTitle; }
    else if (r.parts[0] === "article") { const a = byId.get(r.parts[1]); html = renderArticle(r.parts[1]); if (a) { active = "kind:" + a.kind; title = a.title + " · " + D.meta.shortTitle; } }
    else if (r.parts[0] === "cards") { html = renderCards(r.params); active = "cards"; title = "消卡速查 · " + D.meta.shortTitle; }
    else if (r.parts[0] === "glossary") { html = renderGlossary(r.params); active = "glossary"; title = "术语表 · " + D.meta.shortTitle; }
    else if (r.parts[0] === "my") { html = renderMy(); active = "my"; title = "我的速查 · " + D.meta.shortTitle; }
    else if (r.parts[0] === "search") { html = renderSearch(r.params); title = "搜索 · " + D.meta.shortTitle; }
    else if (r.parts[0] === "about") { html = renderAbout(); active = "about"; title = "资料说明 · " + D.meta.shortTitle; }
    else html = renderNotFound();
    buildNav(active); main.innerHTML = html; document.title = title; bindPage(r); window.scrollTo(0, 0); main.focus({ preventScroll: true });
  }
  function bindPage(r) {
    $$("[data-fav]", main).forEach((b) => b.addEventListener("click", () => toggleFav(b.dataset.fav)));
    $$("[data-read]", main).forEach((b) => b.addEventListener("click", () => toggleRead(b.dataset.read)));
    $$("[data-clear]", main).forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.clear === "recent") { store.recent = []; saveStore(); render(); toast("已清空最近查看"); }
      if (b.dataset.clear === "read") { store.read = []; saveStore(); render(); toast("已清空已读标记"); }
    }));
    const gi = $("#glossaryInput");
    if (gi) {
      const apply = () => { const q = norm(gi.value); let shown = 0; $$("[data-glossary]", main).forEach((el) => { const ok = !q || el.dataset.text.includes(q); el.hidden = !ok; if (ok) shown++; }); $("#glossaryCount").textContent = `${shown} 个术语`; $("#glossaryEmpty").hidden = shown > 0; };
      gi.addEventListener("input", apply); if (gi.value) apply();
    }
    const spf = $("#searchPageForm");
    if (spf) spf.addEventListener("submit", (ev) => { ev.preventDefault(); const q = $("#searchPageInput").value.trim(); const hash = q ? `#/search?q=${encodeURIComponent(q)}` : "#/search"; if (location.hash === hash) render(); else location.hash = hash; });
    const focus = r.params.get("focus");
    if (focus) { const target = document.getElementById(focus.startsWith("p-") ? focus : `method-${focus}`); if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" })); }
  }

  // ── 抽屉、搜索框与全局键盘 ───────────────────────────────
  function openDrawer() { document.body.classList.add("drawer-open"); const b = $("#mobileMenu"); if (b) b.setAttribute("aria-expanded", "true"); sidebar.querySelector("a,button")?.focus(); }
  function closeDrawer() { document.body.classList.remove("drawer-open"); const b = $("#mobileMenu"); if (b) b.setAttribute("aria-expanded", "false"); }
  const modal = $("#searchModal"), searchInput = $("#searchInput"), searchResults = $("#searchResults"), searchMeta = $("#searchMeta");
  let hits = [], selected = -1, lastFocus = null;
  function updateSearchUI() {
    const q = searchInput.value.trim();
    if (!q) {
      hits = []; selected = -1; searchMeta.textContent = "名字没记全也没关系";
    searchResults.innerHTML = `<div class="search-empty"><span>✦</span><p>搜索人物、事件、卡牌或关键词。</p><div class="suggestion-label">常用词</div><div class="suggestion-row">${["梅姬", "俺寻思", "金杀戮", "猜忌", "屠龙"].map((s) => `<button type="button" class="filter-chip" data-search-suggest="${s}">${s}</button>`).join("")}</div><div class="suggestion-label">分类</div><div class="suggestion-row">${Object.entries(D.kinds).map(([k, v]) => `<a class="filter-chip" href="#/browse/${k}">${v.plural}</a>`).join("")}<a class="filter-chip" href="#/cards">消卡速查</a><a class="filter-chip" href="#/problems">可能存在的问题</a></div></div>`;
      return;
    }
    hits = runSearch(q, 14); selected = hits.length ? 0 : -1;
    searchMeta.textContent = hits.length ? `找到 ${hits.length} 条；按 ↑ ↓ 选择，回车打开` : "没有直接命中";
    if (!hits.length) {
      searchResults.innerHTML = `<div class="search-empty"><span>✦</span><p>没找到「${esc(q)}」。换个更短的词，或者点这里看看：</p><div class="suggestion-row">${["梅姬", "折卡", "猜忌", "金征服", "屠龙"].filter((s) => s !== q).map((s) => `<button type="button" class="filter-chip" data-search-suggest="${s}">${s}</button>`).join("")}</div></div>`;
      return;
    }
    searchResults.innerHTML = hits.slice(0, 14).map((h, i) => `<div data-hit-index="${i}" class="${i === 0 ? "is-selected" : ""}">${searchHit(h.doc, q)}</div>`).join("") + `<a class="view-all-results" href="#/search?q=${encodeURIComponent(q)}">查看全部结果 ${icon("arrow")}</a>`;
  }
  function renderSelection() {
    const wraps = $$("[data-hit-index]", searchResults);
    wraps.forEach((w) => w.classList.toggle("is-selected", Number(w.dataset.hitIndex) === selected));
    if (selected >= 0) wraps[selected]?.scrollIntoView({ block: "nearest" });
  }
  function openSearch(prefill = "") { lastFocus = document.activeElement; modal.hidden = false; document.body.classList.add("search-open"); searchInput.value = prefill; updateSearchUI(); searchInput.focus(); searchInput.select(); }
  function closeSearch() { if (modal.hidden) return; modal.hidden = true; document.body.classList.remove("search-open"); if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus(); }
  function openSelectedHit() { if (!hits.length) return; const i = Math.max(0, selected), href = hits[i].doc.href; closeSearch(); location.hash = href; }
  if (modal) {
    searchInput.addEventListener("input", updateSearchUI);
    searchResults.addEventListener("click", (e) => { const sug = e.target.closest("[data-search-suggest]"); if (sug) { searchInput.value = sug.dataset.searchSuggest; updateSearchUI(); searchInput.focus(); return; } if (e.target.closest("a")) closeSearch(); });
    modal.addEventListener("click", (e) => { if (e.target === modal) closeSearch(); });
    $$("[data-close-search]", modal).forEach((b) => b.addEventListener("click", closeSearch));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); if (!hits.length) return; selected = (selected + 1) % hits.length; renderSelection(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (!hits.length) return; selected = (selected - 1 + hits.length) % hits.length; renderSelection(); }
      else if (e.key === "Enter") { e.preventDefault(); openSelectedHit(); }
    });
  }
  const lightbox = $("#lightbox"), lightboxImg = $("#lightboxImg"), lightboxCaption = $("#lightboxCaption");
  if (lightbox) {
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".skip-link")) { e.preventDefault(); main.focus({ preventScroll: false }); return; }
    const zoom = e.target.closest("[data-zoom]");
    if (zoom) {
      e.preventDefault();
      lightboxImg.src = zoom.dataset.zoom;
      lightboxImg.alt = zoom.dataset.zoomAlt || "";
      lightboxCaption.textContent = zoom.dataset.zoomCaption || "";
      if (typeof lightbox.showModal === "function") lightbox.showModal(); else lightbox.setAttribute("open", "");
      return;
    }
    if (e.target.closest("[data-close-lightbox]")) { lightbox.close(); return; }
    const op = e.target.closest("[data-open-search]"); if (op) { e.preventDefault(); openSearch(); return; }
    const toggle = e.target.closest("#mobileMenu"); if (toggle) { document.body.classList.contains("drawer-open") ? closeDrawer() : openDrawer(); }
    if (e.target.closest("#drawerScrim")) closeDrawer();
    if (e.target.closest("#sidebar a")) closeDrawer();
    if (e.target.closest("#mobileSearch")) openSearch();
  });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") || document.activeElement?.isContentEditable;
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); openSearch(); return; }
    if (e.key === "Escape") { if (!modal.hidden) closeSearch(); else closeDrawer(); return; }
    if (e.key === "Tab" && !modal.hidden) {
      const f = $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', modal).filter((el) => el.offsetParent !== null);
      if (!f.length) return; const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("hashchange", render);
  render();
})();
