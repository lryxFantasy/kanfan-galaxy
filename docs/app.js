/* ============================================================
   看番图书馆 · 应用逻辑
   零依赖 · localStorage 持久化 · 支持自己加条目
   ============================================================ */

/* ---------- 存储键 ---------- */
const LS_KEY    = "watchlib.v1";         // 分数/状态覆盖层（我）
const LS_P2     = "watchlib.p2.v1";      // 分数/状态覆盖层（对象）
const LS_WHO    = "watchlib.who";        // 当前身份：me | partner
const LS_CUSTOM = "watchlib.custom.v1";  // 用户自己加的条目
/* 跳过冷却：在打分模式里「跳过」= 没看过，一段时间内不再推给你评分。
   两人各存一份，互不污染。 */
const SKIP_DAYS = 14;
const SKIP_MS   = SKIP_DAYS * 86400000;

/* 当前身份。两人的打分完全隔离，切身份会整页重载（UNIVERSE 只在模块加载时算一次）。 */
const WHO = (function () {
  try { return localStorage.getItem(LS_WHO) === "partner" ? "partner" : "me"; }
  catch { return "me"; }
})();
const ovKeyOf = w => (w === "partner" ? LS_P2 : LS_KEY);
const whoName = w => (w === "partner" ? "对象" : "我");

function loadJSON(k, def) {
  try { return JSON.parse(localStorage.getItem(k) || "null") ?? def; }
  catch { return def; }
}
let OV = loadJSON(ovKeyOf(WHO), {});
let CUSTOM = loadJSON(LS_CUSTOM, []);

function saveOV()     { localStorage.setItem(ovKeyOf(WHO), JSON.stringify(OV)); }
function saveCustom() { localStorage.setItem(LS_CUSTOM, JSON.stringify(CUSTOM)); }

/* ---------- 跳过冷却 ----------
   语义（用户 2026-11-26 明确）：跳过 == 没看过，不是"看过但不想打分"。
   所以跳过会显式把状态写成 none，并记一个到期时间；
   到期前不进「打分模式」的池子，也不进「抽一部」的池子。 */
const skipKeyOf = w => (w === "partner" ? "watchlib.p2.skip.v1" : "watchlib.skip.v1");
let SKIP = loadJSON(skipKeyOf(WHO), {});

function saveSkip() { localStorage.setItem(skipKeyOf(WHO), JSON.stringify(SKIP)); }

/* 清掉已到期的记录（顺手写盘） */
function pruneSkip() {
  const now = Date.now();
  let changed = false;
  for (const k in SKIP) if (!(SKIP[k] > now)) { delete SKIP[k]; changed = true; }
  if (changed) saveSkip();
  return changed;
}

/* 标记跳过：从现在起 SKIP_DAYS 天内不再推 */
function markSkipped(it) {
  SKIP[keyOf(it)] = Date.now() + SKIP_MS;
  saveSkip();
}

function isSkippedNow(it) {
  const t = SKIP[keyOf(it)];
  return !!t && t > Date.now();
}

function clearSkip() { SKIP = {}; saveSkip(); }

/* 单条提前放回来 */
function clearSkipOf(it) {
  const k = keyOf(it);
  if (!(k in SKIP)) return false;
  delete SKIP[k];
  saveSkip();
  return true;
}

function skipStats() {
  pruneSkip();
  const now = Date.now();
  const keys = Object.keys(SKIP);
  let minDays = null;
  for (const k of keys) {
    const d = Math.ceil((SKIP[k] - now) / 86400000);
    if (minDays === null || d < minDays) minDays = d;
  }
  return { n: keys.length, days: SKIP_DAYS, soonest: minDays };
}

function keyOf(it) { return it.t + "|" + it.y; }

/* 切身份：写 localStorage 后整页重载，让 UNIVERSE / ALL 按新身份重算 */
function switchWho(w) {
  if (w === WHO) return;
  try { localStorage.setItem(LS_WHO, w); } catch {}
  location.reload();
}

/* ---------- 解析候选库 ----------
   LIB 本身已经是模板字面量求值后的字符串，直接按行解析。 */
function parseRows(text, prefix, src) {
  if (typeof text !== "string") return [];
  return text.split("\n")
    .map(l => l.trim())
    .filter(l => l && !l.startsWith("#"))
    .map((line, i) => {
      const [t, o, y, cat, g, s, st, fam, note] = line.split("|");
      return {
        id: prefix + String(i).padStart(3, "0"),
        t: t || "", o: o || "", y: y || "",
        cat: cat || "anime",
        g: (g || "").split(",").filter(Boolean),
        s: (s === "" || s === undefined || s === null) ? null : Number(s),
        st: st || "none",
        fam: fam || "other",
        note: note || "",
        src,
      };
    });
}

const LIBDB = parseRows(typeof LIB === "string" ? LIB : "", "c", "lib");

/* ---------- 合并全库 ----------
   顺序 DB（权威打分） → 候选库 → 用户自建；同 key 时先来的胜出。 */
const UNIVERSE = (() => {
  const seen = new Map();
  for (const it of DB.concat(LIBDB).concat(CUSTOM)) {
    if (!it.t) continue;
    const k = keyOf(it);
    if (seen.has(k)) continue;
    seen.set(k, true);
    const o = OV[k];
    seen.set(k, o ? Object.assign({}, it, {
      s: o.s !== undefined ? o.s : it.s,
      st: o.st !== undefined ? o.st : it.st,
      note: o.note !== undefined ? o.note : it.note,
      fam: o.fam !== undefined ? o.fam : it.fam,
      cat: o.cat !== undefined ? o.cat : it.cat,
    }) : it);
  }
  return [...seen.values()];
})();

/* ---------- 同作品合并 ----------
   用户要求：同一作品的动画 / 漫画 / 第二季 合成一张卡，
   但 JOJO 这种换主角换时代的异质续作不合并。 */
const NO_MERGE = /JOJO|JoJo|jojo/i;
const MERGE_SUFFIX = [
  /\s*[（(]漫画全[）)]\s*$/, /\s*[（(]漫画短篇[）)]\s*$/, /\s*[（(]漫画[）)]\s*$/,
  /\s*[（(]真人版[）)]\s*$/, /\s*[（(]真人[）)]\s*$/, /\s*[（(]动画[）)]\s*$/, /\s*[（(]电影[）)]\s*$/,
  /\s*第[一二三四五六七八九十]+季\s*$/, /\s*最终季\s*$/, /\s*新季\s*$/, /\s*S\d+\s*$/i,
  /\s*OVA\s*$/i, /\s*剧场版\s*$/, /\s*短篇\s*$/, /\s*重制版\s*$/, /\s*续\s*$/, /\s*篇\s*$/,
];
function mergeKey(t) {
  let s = String(t).trim();
  for (let i = 0; i < 4; i++) {
    let hit = false;
    for (const re of MERGE_SUFFIX) {
      if (re.test(s)) { s = s.replace(re, "").trim(); hit = true; }
    }
    if (!hit) break;
  }
  return s || String(t).trim();
}

/* 主的优先级：已打分的 > 动画剧集 > 其它 > 候选库 */
const CAT_RANK = { anime: 0, afilm: 1, west: 1, manga: 2, drama: 3, film: 3 };
function pickMain(a, b) {
  const sa = a.s !== null ? 0 : 1, sb = b.s !== null ? 0 : 1;
  if (sa !== sb) return sa - sb;
  const ca = CAT_RANK[a.cat] ?? 9, cb = CAT_RANK[b.cat] ?? 9;
  if (ca !== cb) return ca - cb;
  return 0;
}

const ALL = (() => {
  const groups = new Map();
  for (const it of UNIVERSE) {
    const k = NO_MERGE.test(it.t) ? "##" + keyOf(it) : mergeKey(it.t);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const out = [];
  for (const [, arr] of groups) {
    if (arr.length === 1) { out.push(arr[0]); continue; }
    const sorted = arr.slice().sort(pickMain);
    const main = sorted[0];
    const sib = sorted.slice(1);
    // 继承兄弟的封面/别名/标签
    const mediaSet = new Set(arr.map(x => x.cat));
    out.push(Object.assign({}, main, {
      sib,
      media: [...mediaSet],
      alias: sib.map(x => x.t),
      coverHint: [main.t].concat(sib.map(x => x.t)),
      g: [...new Set(arr.flatMap(x => x.g))],
      note: main.note || sib.map(x => x.note).find(Boolean) || "",
    }));
  }
  return out;
})();

/* ---------- 已打分计数（分身份） ----------
   权威分在 data.js 里，属于「我」；覆盖层按身份分开存。
   双人模式原来数 localStorage 的键，漏掉 data.js 那批基线，
   所以显示 88 而统计条是 135 —— 两处必须走同一个口径。 */
const DB_S = new Map(DB.map(function (it) { return [keyOf(it), it.s]; }));
function rawHasScore(it) {
  const k = keyOf(it);
  if (DB_S.has(k)) {
    const v = DB_S.get(k);
    return v !== null && v !== undefined;
  }
  const sib = it.sib || [];
  for (let i = 0; i < sib.length; i++) {
    const sk = keyOf(sib[i]);
    if (DB_S.has(sk)) {
      const sv = DB_S.get(sk);
      if (sv !== null && sv !== undefined) return true;
    }
  }
  return false;
}
function scoredCountOf(w) {
  const ov = loadJSON(ovKeyOf(w), {});
  let n = 0;
  for (const it of ALL) {
    const o = ov[keyOf(it)];
    let sv;
    if (o && o.s !== undefined) sv = o.s;
    else sv = (w === "me" && rawHasScore(it)) ? 1 : null;
    if (sv !== null && sv !== undefined) n++;
  }
  return n;
}

/* id → 条目（含被合并的兄弟，用于弹层切换） */
const BY_ID = (() => {
  const m = new Map();
  for (const it of ALL) {
    m.set(it.id, it);
    for (const s of it.sib || []) m.set(s.id, it);
  }
  return m;
})();

/* ---------- 标签索引（tags.js 提供，382 个标签 / 12 组） ---------- */
const HAS_TAGS = typeof tagsOfTitle === "function";
const TAG_GROUPS = (typeof TAG_GROUP === "object") ? TAG_GROUP : {};
const TAG_LOOKUP = (typeof TAG_GROUP_LOOKUP === "object") ? TAG_GROUP_LOOKUP : {};
const TAG_CNT = (typeof TAG_COUNT === "object" && TAG_COUNT instanceof Map) ? TAG_COUNT : new Map();
const TAG_NAME = (typeof TAG_DEF === "object") ? TAG_DEF : {};

/* 每部作品的标签：主条目标签 ∪ 被合并兄弟的标签 */
const TAGS_OF = (() => {
  const m = new Map();
  if (!HAS_TAGS) return m;
  for (const it of ALL) {
    const set = new Set();
    for (const t of [it.t].concat(it.alias || [])) {
      for (const c of tagsOfTitle(t) || []) set.add(c);
    }
    m.set(it.id, [...set]);
  }
  return m;
})();

function tagsFor(id) { return TAGS_OF.get(id) || []; }

/* ---------- 标签强度分（0~100）---------- */
const HAS_TAGW = typeof tagwOf === "function";
/* 某条目各标签的强度：{code: 0~100}；同名兄弟（漫画版/真人版）取并集，大的赢 */
function tagwFor(it) {
  if (!HAS_TAGW) return null;
  const names = [it.t].concat(it.alias || []);
  const out = {};
  let any = false;
  for (const n of names) {
    const d = tagwOf(n);
    if (!d) continue;
    any = true;
    for (const c in d) if (!(c in out) || d[c] > out[c]) out[c] = d[c];
  }
  return any ? out : null;
}
/* 按强度降序取标签；无强度数据时回落到整个标签集（强度按 0 处理） */
function tagsWeighted(it) {
  const w = tagwFor(it);
  if (w) {
    return Object.keys(w).map(c => ({ c, w: w[c] })).sort((a, b) => b.w - a.w);
  }
  return tagsFor(it.id).map(c => ({ c, w: 0 }));
}

/* ---------- 状态 ---------- */
const S = { cat: "all", st: new Set(), fam: new Set(), tags: new Set(), q: "", sort: "score", view: "grid" };

/* ---------- 工具 ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function artChar(t) {
  const clean = String(t).replace(/[（(].*?[）)]/g, "").replace(/[·:：\-–—！!？?]/g, "").trim();
  return clean.slice(0, 2) || "?";
}
function scoreText(s) {
  if (s === null || s === undefined) return "—";
  return Number.isInteger(s) ? String(s) : Number(s).toFixed(1);
}

/* 五星半星制：10 档，0.5 步进；0 分单独表示「立场否决」 */
const SCORE_STEPS = [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5];

let toastTimer = null;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2000);
}

/* ---------- 顶部标签页 ---------- */
const TAB_DEFS = [
  { k: "all",    n: "全部",     i: "◈" },
  { k: "scored", n: "我的打分", i: "★" },
  { k: "todo",   n: "待勾",     i: "○" },
  { k: "anime",  n: "动画剧集", i: "📺" },
  { k: "afilm",  n: "动画电影", i: "🎬" },
  { k: "manga",  n: "漫画",     i: "📖" },
  { k: "west",   n: "欧美动画", i: "🌍" },
  { k: "drama",  n: "真人剧",   i: "🎭" },
  { k: "film",   n: "真人电影", i: "🎥" },
];

function countFor(k) {
  if (k === "all") return ALL.length;
  if (k === "scored") return ALL.filter(x => x.s !== null).length;
  if (k === "todo") return ALL.filter(x => x.st === "none" && x.s === null).length;
  return ALL.filter(x => x.cat === k).length;
}

function renderTabs() {
  const el = $("tabs");
  el.innerHTML = TAB_DEFS.map(d =>
    `<button class="tab ${S.cat === d.k ? "on" : ""}" data-cat="${d.k}">
       <span class="ti">${d.i}</span>${d.n}<span class="n">${countFor(d.k)}</span>
     </button>`).join("");
  el.querySelectorAll(".tab").forEach(b => {
    b.onclick = () => {
      S.cat = b.dataset.cat;
      renderTabs(); render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });
}

/* ---------- 统计条 ---------- */
function renderStats() {
  const scored = ALL.filter(x => x.s !== null);
  const avg = scored.length ? scored.reduce((a, b) => a + b.s, 0) / scored.length : 0;
  const five = scored.filter(x => x.s >= 4.5).length;
  const watching = ALL.filter(x => x.st === "watching").length;
  const todo = ALL.filter(x => x.st === "none" && x.s === null).length;

  const items = [
    { k: "总收录", v: ALL.length,  u: "部作品", c: "var(--a1)" },
    { k: "已打分", v: scored.length, u: "部",   c: "var(--a2)" },
    { k: "平均分", v: avg.toFixed(2), u: "只算打过分的", c: "var(--a4)" },
    { k: "4.5↑",   v: five,        u: "部高分", c: "var(--ok)" },
    { k: "在看",   v: watching,    u: "部",     c: "var(--a3)" },
    { k: "待勾",   v: todo,        u: "部未看", c: "var(--dim)" },
  ];

  /* 分数分布条 */
  const buckets = [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5, 0];
  const cnt = {};
  for (const x of scored) cnt[x.s] = (cnt[x.s] || 0) + 1;
  const maxC = Math.max(1, ...Object.values(cnt));
  const bars = buckets.filter(b => cnt[b]).map(b =>
    `<div class="bar" title="${scoreText(b)} 分 · ${cnt[b]} 部">
       <div class="bfill" style="height:${Math.round(cnt[b] / maxC * 100)}%; background:${barColor(b)}"></div>
       <span class="blab">${scoreText(b)}</span>
     </div>`).join("");

  $("statsbar").innerHTML =
    items.map(i =>
      `<div class="stat" style="--c:${i.c}">
         <div class="k">${i.k}</div>
         <div class="v">${i.v}</div>
         <div class="s">${i.u}</div>
       </div>`).join("") +
    `<div class="stat dist">
       <div class="k">分数分布</div>
       <div class="barbox">${bars}</div>
     </div>`;
}

function barColor(v) {
  if (v <= 0) return "rgba(248,113,113,.9)";
  if (v >= 5) return "rgba(52,211,153,.9)";
  if (v >= 4.5) return "rgba(34,211,238,.9)";
  if (v >= 4) return "rgba(96,165,250,.9)";
  if (v >= 3.5) return "rgba(251,191,36,.85)";
  if (v >= 3) return "rgba(148,163,184,.8)";
  if (v >= 2.5) return "rgba(129,140,165,.8)";
  if (v >= 2) return "rgba(113,124,148,.78)";
  if (v >= 1.5) return "rgba(190,120,120,.8)";
  if (v >= 1) return "rgba(226,110,110,.84)";
  return "rgba(240,90,90,.86)";
}

/* ---------- 筛选 chip ---------- */
const ST_DEFS = [
  { k: "scored",   n: "已打分" },
  { k: "seen",     n: "看过" },
  { k: "watching", n: "在看" },
  { k: "want",     n: "想看" },
  { k: "none",     n: "未看" },
];

function renderFilters() {
  const stEl = $("stFilters");
  stEl.innerHTML = ST_DEFS.map(d => {
    const c = d.k === "scored"
      ? ALL.filter(x => x.s !== null).length
      : ALL.filter(x => x.st === d.k).length;
    return `<button class="chip ${S.st.has(d.k) ? "on" : ""}" data-st="${d.k}">${d.n}<span class="c">${c}</span></button>`;
  }).join("");
  stEl.querySelectorAll(".chip").forEach(b => {
    b.onclick = () => {
      const k = b.dataset.st;
      S.st.has(k) ? S.st.delete(k) : S.st.add(k);
      renderFilters(); render();
    };
  });

  const famEl = $("famFilters");
  famEl.innerHTML = Object.entries(FAMS).map(([k, v]) => {
    const c = ALL.filter(x => x.fam === k).length;
    if (!c) return "";
    return `<button class="chip famchip ${S.fam.has(k) ? "on" : ""}" data-fam="${k}">
              <i class="${v.cls}-dot"></i>${v.name}<span class="c">${c}</span>
            </button>`;
  }).join("");
  famEl.querySelectorAll(".chip").forEach(b => {
    b.onclick = () => {
      const k = b.dataset.fam;
      S.fam.has(k) ? S.fam.delete(k) : S.fam.add(k);
      renderFilters(); render();
    };
  });
}

/* ---------- 标签筛选面板 ---------- */
const TAG_TOP = (() => {
  /* 只展示在库里至少出现 3 次的标签，避免长尾把面板撑爆 */
  const arr = [];
  for (const [g, def] of Object.entries(TAG_GROUPS)) {
    const list = (def.tags || [])
      .map(c => ({ c, n: TAG_CNT.get(c) || 0 }))
      .filter(x => x.n >= 3)
      .sort((a, b) => b.n - a.n);
    if (list.length) arr.push({ g, name: def.n || g, list });
  }
  /* 组顺序按总热度排 */
  arr.sort((a, b) => b.list.reduce((s, x) => s + x.n, 0) - a.list.reduce((s, x) => s + x.n, 0));
  return arr;
})();

let tagQuery = "";

function renderTagPanel() {
  const box = $("tagGroups");
  if (!box) return;
  const q = tagQuery.toLowerCase();
  box.innerHTML = TAG_TOP.map(grp => {
    const list = grp.list.filter(x => !q || (TAG_NAME[x.c] || x.c).toLowerCase().includes(q));
    if (!list.length) return "";
    return `<div class="tp-grp">
      <div class="tp-gname">${esc(grp.name)}<i>${list.length}</i></div>
      <div class="tp-chips">${list.map(x =>
        `<button class="tchip ${S.tags.has(x.c) ? "on" : ""}" data-tag="${esc(x.c)}">
           ${esc(TAG_NAME[x.c] || x.c)}<span class="c">${x.n}</span></button>`).join("")}</div>
    </div>`;
  }).join("") || `<div class="tp-empty">没找到这个标签</div>`;

  box.querySelectorAll(".tchip").forEach(b => {
    b.onclick = () => {
      const c = b.dataset.tag;
      S.tags.has(c) ? S.tags.delete(c) : S.tags.add(c);
      b.classList.toggle("on", S.tags.has(c));
      renderTagSel(); renderTagCount(); render();
    };
  });
}

function renderTagCount() {
  const el = $("tpCount");
  if (el) el.textContent = S.tags.size ? S.tags.size : "";
  const clr = $("tagClearInline");
  if (clr) clr.classList.toggle("on", S.tags.size > 0);
}

function renderTagSel() {
  const el = $("tagSel");
  if (!el) return;
  if (!S.tags.size) {
    el.innerHTML = `<span class="tsel-empty">未选 · 可在右侧面板里多选</span>`;
  } else {
    el.innerHTML = [...S.tags].map(c =>
      `<button class="tselchip" data-tag="${esc(c)}" title="点掉">${esc(TAG_NAME[c] || c)}<i>✕</i></button>`
    ).join("");
    el.querySelectorAll(".tselchip").forEach(b => {
      b.onclick = () => {
        S.tags.delete(b.dataset.tag);
        renderTagSel(); renderTagCount(); renderTagPanel(); render();
      };
    });
  }
  renderTagCount();
}

function bindTagFilter() {
  if (!$("tagMore")) return;
  const panel = $("tagPanel");
  const back = $("tagBack");
  const openPanel = () => {
    back.classList.add("on");
    panel.classList.add("on");
    renderTagPanel();
    $("tagSearch").focus();
  };
  const closePanel = () => {
    back.classList.remove("on");
    panel.classList.remove("on");
  };
  window.__closeTagPanel = closePanel;
  $("tagMore").onclick = () => {
    if (panel.classList.contains("on")) closePanel(); else openPanel();
  };
  back.onclick = closePanel;
  $("tagClose").onclick = closePanel;
  $("tagClear").onclick = () => {
    S.tags.clear();
    renderTagSel(); renderTagPanel(); render();
  };
  $("tagClearInline").onclick = () => {
    S.tags.clear();
    renderTagSel(); renderTagPanel(); render();
  };
  $("tagSearch").oninput = e => { tagQuery = e.target.value.trim(); renderTagPanel(); };
}

/* ---------- 过滤 + 排序 ---------- */
function currentList() {
  let list = ALL.slice();

  if (S.cat === "scored") list = list.filter(x => x.s !== null);
  else if (S.cat === "todo") list = list.filter(x => x.st === "none" && x.s === null);
  else if (S.cat !== "all") list = list.filter(x => x.cat === S.cat);

  if (S.st.size) {
    list = list.filter(x => {
      for (const k of S.st) {
        if (k === "scored" && x.s !== null) return true;
        if (x.st === k) return true;
      }
      return false;
    });
  }
  if (S.fam.size) list = list.filter(x => S.fam.has(x.fam));

  if (S.tags.size) {
    list = list.filter(x => {
      const ts = TAGS_OF.get(x.id);
      if (!ts || !ts.length) return false;
      for (const c of S.tags) if (ts.includes(c)) return true;
      return false;
    });
  }

  if (S.q) {
    const q = S.q.toLowerCase();
    list = list.filter(x =>
      String(x.t).toLowerCase().includes(q) ||
      String(x.o || "").toLowerCase().includes(q) ||
      (x.alias || []).some(a => String(a).toLowerCase().includes(q)) ||
      (x.g || []).some(g => String(g).toLowerCase().includes(q)) ||
      (TAGS_OF.get(x.id) || []).some(c => (TAG_NAME[c] || "").toLowerCase().includes(q)) ||
      (FAMS[x.fam]?.name || "").includes(S.q)
    );
  }

  const cmp = {
    score:   (a, b) => (b.s ?? -1) - (a.s ?? -1),
    scoreUp: (a, b) => (a.s ?? 99) - (b.s ?? 99),
    year:    (a, b) => (parseInt(b.y) || 0) - (parseInt(a.y) || 0),
    yearUp:  (a, b) => (parseInt(a.y) || 9999) - (parseInt(b.y) || 9999),
    title:   (a, b) => a.t.localeCompare(b.t, "zh"),
    random:  () => Math.random() - 0.5,
  }[S.sort] || (() => 0);

  list.sort(cmp);
  return list;
}

/* ---------- 渲染 ---------- */
/* ---------- 封面 ---------- */
function coverSrc(it) {
  if (typeof coverOf === "function") {
    for (const t of [it.t].concat(it.coverHint || [])) {
      const c = coverOf(t);
      if (c) return c;
    }
  }
  return null;
}
function artHtml(it) {
  const c = coverSrc(it);
  if (c) {
    return `<img class="art-img" src="${esc(c)}" alt="" loading="lazy" decoding="async"
      onerror="this.classList.add('dead')">`;
  }
  return `<div class="art-char">${esc(artChar(it.t))}</div>`;
}

/* ---------- 卡片上的标签（取最有辨识度的 3 个：越少见的越靠前） ---------- */
const TAG_RARITY = (() => {
  const m = new Map();
  for (const [c, n] of TAG_CNT) {
    /* 出现越少越"具体"，给越高的稀有度分；但出现 1 次的多半是手写特例，稍微压一点 */
    m.set(c, n <= 1 ? 4.0 : 1 / Math.pow(n, 0.62));
  }
  return m;
})();

function cardTags(it) {
  if (!HAS_TAGS) return "";
  const all = tagsWeighted(it);
  if (!all.length) return "";
  const MEDIA = ["tv", "manga", "anime", "movie", "film"];
  const pick = all
    .filter(x => !MEDIA.includes(x.c))
    .sort((a, b) => (b.w - a.w) || ((TAG_RARITY.get(b.c) || 0) - (TAG_RARITY.get(a.c) || 0)))
    .slice(0, 3)
    .map(x => `<span class="ctag"${x.w ? ` data-w="${x.w}"` : ""}>${esc(TAG_NAME[x.c] || x.c)}</span>`)
    .join("");
  return pick ? `<div class="ctags">${pick}</div>` : "";
}

/* ---------- 列表视图的一行标签 ---------- */
function listTags(it) {
  if (!HAS_TAGS) return "";
  const all = tagsWeighted(it);
  if (!all.length) return "";
  const txt = all.slice(0, 8)
    .map(x => (TAG_NAME[x.c] || x.c) + (x.w ? " " + x.w : ""))
    .join(" · ");
  return `<span class="ltags">${esc(txt)}</span>`;
}

function render() {
  const list = currentList();
  const grid = $("grid");
  const uni = $("universe");
  const isUni = S.view === "universe";

  grid.className = S.view === "list" ? "grid listview" : "grid";
  grid.classList.toggle("u2-hide", isUni);
  uni.classList.toggle("on", isUni);

  if (isUni) {
    if (typeof Universe2 !== "undefined") Universe2.show(list);
    renderFoot(list.length);
    return;
  }
  if (typeof Universe2 !== "undefined") Universe2.pause();

  if (!list.length) {
    grid.innerHTML = `<div class="empty"><div class="big">∅</div><p>没有匹配的作品，换个筛选条件，或点右上「＋ 添加」自己加一条</p></div>`;
    renderFoot(0);
    return;
  }

  if (S.view === "list") {
    grid.innerHTML = list.map((it, i) => {
      const fam = FAMS[it.fam] || FAMS.other;
      const y = it.y && it.y !== "未动画化" ? it.y : "";
      return `<div class="lrow" data-id="${it.id}" style="--i:${Math.min(i, 30)}">
        <span class="lscore ${scoreCls(it.s)}">${scoreText(it.s)}</span>
        <span class="ltitle">${esc(it.t)}</span>
        <span class="lmeta">${esc(CATS[it.cat]?.name || "")}${y ? " · " + esc(y) : ""}</span>
        <span class="lfam ${fam.cls}">${it.fam !== "other" ? fam.name : ""}</span>
        ${listTags(it)}
        ${it.st === "watching" ? `<span class="state-tag st-watching" style="position:static;margin-left:6px">在看</span>` : ""}
      </div>`;
    }).join("");
  } else {
    grid.innerHTML = list.map((it, i) => {
      const fam = FAMS[it.fam] || FAMS.other;
      const y = it.y && it.y !== "未动画化" ? it.y : "";
      const multi = it.sib && it.sib.length ? `<span class="multi-tag" title="${esc(it.alias.join(' / '))}">×${it.sib.length + 1}</span>` : "";
      return `<article class="card" data-id="${it.id}" style="--i:${Math.min(i, 40)}; --g:${gradFor(it.t)}">
        <div class="art">
          ${it.st === "watching" ? `<span class="state-tag st-watching">在看</span>` : ""}
          ${it.st === "want" ? `<span class="state-tag st-want">想看</span>` : ""}
          ${it.src === "user" ? `<span class="state-tag st-user">自建</span>` : ""}
          ${multi}
          <span class="badge ${scoreCls(it.s)}">${scoreText(it.s)}</span>
          ${artHtml(it)}
        </div>
        <div class="info">
          <div class="ttl">${esc(it.t)}</div>
          <div class="sub">
            <span>${esc(CATS[it.cat]?.name || "")}</span>
            ${y ? `<span class="dot">·</span><span>${esc(y)}</span>` : ""}
          </div>
          ${it.fam !== "other" ? `<div class="famrow"><span class="fam ${fam.cls}">${fam.name}</span></div>` : ""}
          ${cardTags(it)}
          ${coolBadge(it)}
        </div>
      </article>`;
    }).join("");
  }

  grid.querySelectorAll("[data-id]").forEach(el => {
    el.onclick = () => openModal(el.dataset.id);
  });

  renderFoot(list.length);
}

function renderFoot(shown) {
  $("foot").innerHTML = `
    <span>显示 <b style="color:var(--dim)">${shown}</b> / ${ALL.length}</span>
    <span class="sep">·</span>
    <span>打分存在本机浏览器</span>
    <span class="sep">·</span>
    <span>点条目改分数</span>
    <span class="sep">·</span>
    <span>数据来源 data.js + library.js，也可在界面里直接加</span>`;
}

/* 弹层里的冷却行：跳过 = 没看过，冷却期内不进推荐池 */
function coolSecHtml(it) {
  const k = keyOf(it);
  const t = SKIP[k];
  if (!t || t <= Date.now()) return "";
  const d = Math.max(1, Math.ceil((t - Date.now()) / 86400000));
  return `<div class="msec coolsec">
    <h3>跳过冷却</h3>
    <p class="coolnote">你在打分模式里跳过了它 —— <b>跳过 = 没看过</b>。
      它还差 <b>${d}</b> 天才会重新进推荐池（打分模式 / 抽一部都不会推它）。</p>
    <button class="stbtn" id="mUncool" style="color:var(--a4)">提前放回来</button>
  </div>`;
}

/* 卡片角标：跳过冷却中（跳过 = 没看过，冷却期内不再推） */
function coolBadge(it) {
  const k = keyOf(it);
  const t = SKIP[k];
  if (!t || t <= Date.now()) return "";
  const d = Math.max(1, Math.ceil((t - Date.now()) / 86400000));
  return `<div class="coolrow"><span class="cooltag" title="你在打分模式里跳过了它（= 没看过），${d} 天后会重新进池子">冷却 ${d} 天</span></div>`;
}

/* ---------- 弹层里的标签区（按 12 组分组显示） ---------- */
function tagSecHtml(it) {
  const codes = tagsFor(it.id);
  if (!codes.length) return "";
  const W = tagwFor(it) || {};
  /* 按组归类；组内按该标签在库里的热度排序 */
  const byGroup = new Map();
  for (const c of codes) {
    const g = TAG_LOOKUP[c] || "other";
    if (!byGroup.has(g)) byGroup.set(g, []);
    byGroup.get(g).push(c);
  }
  const order = Object.keys(TAG_GROUPS);
  const rows = [...byGroup.entries()]
    .sort((a, b) => {
      const ia = order.indexOf(a[0]), ib = order.indexOf(b[0]);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    })
    .map(([g, arr]) => {
      const gname = TAG_GROUPS[g]?.n || "其它";
      const chips = arr
        .map(c => ({ c, w: W[c] || 0, n: TAG_CNT.get(c) || 0 }))
        .sort((x, y) => (y.w - x.w) || (y.n - x.n))
        .map(x => {
          const on = S.tags.has(x.c) ? " on" : "";
          const w = x.w ? `<b class="tgw">${x.w}</b>` : "";
          return `<button class="tgchip${on}" data-tagon="${esc(x.c)}"${x.w ? ` title="强度 ${x.w}/100"` : ""}>${esc(TAG_NAME[x.c] || x.c)}${w}</button>`;
        }).join("");
      return `<div class="tgrp"><span class="tgn">${esc(gname)}</span><div class="tgc">${chips}</div></div>`;
    }).join("");
  return `<div class="msec"><h3>标签 · ${codes.length} 个 · 括号内是强度分（点标签加进筛选）</h3><div class="tagbox">${rows}</div></div>`;
}

/* ---------- 外站评分（IMDb / 豆瓣） ---------- */
const HAS_RATINGS = typeof ratingsOf === "function";

function fmtVotes(n) {
  if (!n) return "";
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1e4) return (n / 1e4).toFixed(1).replace(/\.0$/, "") + "万";
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "k";
  return String(n);
}

/* 把 IMDb(10 分制) 与豆瓣(10 分制) 画成同一套条，方便横向比 */
function extRatingsHtml(it) {
  if (!HAS_RATINGS) return "";
  let r = null;
  for (const n of [it.t].concat(it.alias || [])) {
    r = ratingsOf(n);
    if (r) break;
  }
  if (!r) {
    return `<div class="msec"><h3>外站评分</h3>
      <div class="rating-row"><span class="rnone">IMDb 与豆瓣都还没抓到（欧美动画 / 冷门条目常缺）</span></div></div>`;
  }
  const mine = it.s === null ? null : Number(it.s) * 2;   /* 我的 5 星 → 10 分制 */
  const im = r.i, dbv = r.d;
  const cell = (label, v, votes, cls, noVotes) => {
    const has = v !== null && v !== undefined;
    const pct = has ? Math.max(0, Math.min(100, v / 10 * 100)) : 0;
    const note = noVotes ? (has ? "我的分" : "还没打分") : (has ? fmtVotes(votes) + " 人" : "无数据");
    return `<div class="rt ${cls}">
      <span class="rt-n">${label}</span>
      <b class="rt-v">${has ? v.toFixed(1) : "—"}</b>
      <span class="rt-bar"><i style="width:${pct}%"></i></span>
      <span class="rt-c">${note}</span>
    </div>`;
  };
  const rows = [];
  rows.push(cell("IMDb", im, r.iv, "im"));
  rows.push(cell("豆瓣", dbv, r.dv, "db"));
  rows.push(cell("我", mine, null, "me", true));
  /* 差值：以 10 分制比较，正数=我给得更高 */
  let diffTxt = "";
  if (mine !== null && im != null && dbv != null) {
    const avgExt = (im + dbv) / 2;
    const d = mine - avgExt;
    const word = Math.abs(d) < 0.6 ? "跟外站基本一致" : d > 0 ? "比外站高 " + d.toFixed(1) : "比外站低 " + Math.abs(d).toFixed(1);
    diffTxt = `<div class="rt-diff">${word}</div>`;
  }
  return `<div class="msec"><h3>外站评分（10 分制，我的一行 = 我的星数 ×2）</h3>
    <div class="rating-row">${rows.join("")}</div>${diffTxt}</div>`;
}

/* ---------- 详情弹层 ---------- */
let curId = null;

function openModal(id) {
  const it = BY_ID.get(id);
  if (!it) return;
  curId = it.id;

  const fam = FAMS[it.fam] || FAMS.other;
  const scls = scoreCls(it.s);

  const scoreBtns = SCORE_STEPS.map(v =>
    `<button class="scorebtn ${it.s === v ? "on" : ""}" data-s="${v}">${scoreText(v)}</button>`
  ).join("") + `<button class="scorebtn clr" data-s="">清除</button>`;

  const stBtns = [["seen", "看过"], ["watching", "在看"], ["want", "想看"], ["none", "未看"]].map(([k, n]) =>
    `<button class="stbtn ${it.st === k ? "on" : ""}" data-st="${k}">${n}</button>`
  ).join("");

  const famBtns = Object.entries(FAMS).map(([k, v]) =>
    `<button class="stbtn fampick ${it.fam === k ? "on" : ""}" data-fam="${k}">${v.name}</button>`
  ).join("");

  /* 同家族的相关作品：分数高的在前，未打分的在后 */
  const rel = ALL
    .filter(x => x.fam === it.fam && x.id !== it.id && x.s !== null)
    .sort((a, b) => b.s - a.s)
    .slice(0, 6);
  const relHtml = rel.length ? `
    <div class="msec">
      <h3>同家族 · 你也打过的（${fam.name}）</h3>
      <div class="relrow">${rel.map(x =>
        `<button class="relitem" data-rel="${x.id}">
           <span class="rs ${scoreCls(x.s)}">${scoreText(x.s)}</span>${esc(x.t)}
         </button>`).join("")}</div>
    </div>` : "";

  /* 同作品合并进来的其它版本 */
  const sibHtml = (it.sib && it.sib.length) ? `
    <div class="msec">
      <h3>同一作品的其它版本 · 已合并</h3>
      <div class="btnrow sibrow">${[it].concat(it.sib).map(x =>
        `<span class="sibchip ${x.id === it.id ? "on" : ""}">${esc(x.t)}
          <i>${CATS[x.cat]?.name || ""}</i>${x.s !== null ? `<b>${scoreText(x.s)}</b>` : ""}</span>`).join("")}
      </div>
    </div>` : "";

  $("modal").innerHTML = `
    <div class="mhead" style="--g:${gradFor(it.t)}">
      <button class="close" id="mClose">✕</button>
      <h2>${esc(it.t)}</h2>
      ${it.o ? `<div class="orig">${esc(it.o)}</div>` : ""}
      <div class="mchips">
        <span class="mchip">${CATS[it.cat]?.name || ""}</span>
        ${it.y ? `<span class="mchip">${esc(it.y)}</span>` : ""}
        ${it.fam !== "other" ? `<span class="mchip ${fam.cls}">${fam.name}</span>` : ""}
        ${it.src === "user" ? `<span class="mchip st-user">自建</span>` : ""}
      </div>
    </div>
    <div class="mbody">
      <div class="mrow">
        <div class="bigscore ${scls}" id="mBig">${scoreText(it.s)}</div>
        <div class="mrowtxt">
          <div class="k">当前状态</div>
          <div class="v" id="mStatTxt">${STS[it.st]?.name || "未看"}${it.s !== null ? " · 已打分" : ""}</div>
        </div>
        <div class="mnav">
          <button class="stbtn" id="mPrev" title="上一部">‹</button>
          <button class="stbtn" id="mNext" title="下一部">›</button>
        </div>
      </div>

      ${extRatingsHtml(it)}

      ${coolSecHtml(it)}

      <div class="msec">
        <h3>我的打分 · 五星半星（键盘 1~9 打 5→1 星，0 打半星）</h3>
        <div class="scorer" id="mScorer">${scoreBtns}</div>
      </div>

      <div class="msec">
        <h3>状态</h3>
        <div class="btnrow" id="mStatus">${stBtns}</div>
      </div>

      ${sibHtml}

      ${tagSecHtml(it)}

      <div class="msec">
        <h3>归到哪条轴（影响推荐）</h3>
        <div class="btnrow" id="mFam">${famBtns}</div>
      </div>

      ${it.note ? `<div class="msec"><h3>备注</h3><p class="note">${esc(it.note)}</p></div>` : ""}

      ${relHtml}

      <div class="msec danger">
        ${it.src === "user"
          ? `<button class="stbtn" id="mDelete" style="color:var(--bad)">删掉这条（自建）</button>`
          : `<button class="stbtn" id="mReset" style="color:var(--bad)">清掉我在这条上的记录</button>`}
      </div>
    </div>`;

  $("mask").classList.add("on");
  document.body.style.overflow = "hidden";
  MASK_GUARD = Date.now();   /* 同一手势补发的 click 不能立刻把弹层关掉 */

  $("mClose").onclick = closeModal;

  /* 提前放回来：删掉冷却记录后重开弹层刷新这一块 */
  if ($("mUncool")) $("mUncool").onclick = () => {
    if (clearSkipOf(it)) {
      toast(`已把「${it.t}」放回推荐池`);
      refreshAll();
      openModal(it.id);
    }
  };

  /* 打分：不再关闭弹层，就地更新 */
  function paint() {
    const big = $("mBig");
    if (big) { big.textContent = scoreText(it.s); big.className = "bigscore " + scoreCls(it.s); }
    const stt = $("mStatTxt");
    if (stt) stt.textContent = (STS[it.st]?.name || "未看") + (it.s !== null ? " · 已打分" : "");
    $("mScorer").querySelectorAll(".scorebtn").forEach(b => {
      if (b.dataset.s === "") { b.classList.remove("on"); return; }
      b.classList.toggle("on", it.s !== null && Number(b.dataset.s) === it.s);
    });
    $("mStatus").querySelectorAll(".stbtn").forEach(b => {
      b.classList.toggle("on", b.dataset.st === it.st);
    });
  }

  $("mScorer").querySelectorAll(".scorebtn").forEach(b => {
    b.onclick = () => {
      const raw = b.dataset.s;
      if (raw === "") {                 /* 清除 */
        setOv(it, { s: null, st: it.st });
        paint();
        toast(`已清除 ${it.t} 的分数`);
        renderTabs(); renderStats(); renderFilters();
        if (S.view !== "universe") {
          const card = $("grid").querySelector(`[data-id="${it.id}"] .badge`);
          if (card) { card.textContent = scoreText(null); card.className = "badge bp"; }
        }
        return;
      }
      const v = Number(raw);
      setOv(it, { s: v, st: "seen" });
      paint();
      const idx = $("grid").querySelectorAll(".card").length;
      toast(`记录 ${it.t} = ${scoreText(v)}　（不关窗，继续改）`);
      renderTabs(); renderStats(); renderFilters();
      if (S.view !== "universe") {
        const card = $("grid").querySelector(`[data-id="${it.id}"] .badge`);
        if (card) { card.textContent = scoreText(v); card.className = "badge " + scoreCls(v); }
      }
    };
  });
  $("mStatus").querySelectorAll(".stbtn").forEach(b => {
    b.onclick = () => {
      setOv(it, { st: b.dataset.st });
      paint();
      toast(`状态 → ${STS[b.dataset.st].name}`);
      renderTabs(); renderStats(); renderFilters();
    };
  });
  $("mFam").querySelectorAll(".stbtn").forEach(b => {
    b.onclick = () => {
      setOv(it, { fam: b.dataset.fam });
      toast(`家族 → ${FAMS[b.dataset.fam].name}`);
      renderTabs(); renderStats(); renderFilters();
    };
  });

  /* 上下一条：按当前列表顺序走，方便连续打分 */
  const seq = currentList().map(x => x.id);
  const pos = seq.indexOf(it.id);
  const prev = pos > 0 ? seq[pos - 1] : null;
  const next = pos >= 0 && pos < seq.length - 1 ? seq[pos + 1] : null;
  if ($("mPrev")) $("mPrev").onclick = () => { if (prev) openModal(prev); };
  if ($("mNext")) $("mNext").onclick = () => { if (next) openModal(next); };

  $("modal").querySelectorAll("[data-tagon]").forEach(b => {
    b.onclick = () => {
      const c = b.dataset.tagon;
      S.tags.has(c) ? S.tags.delete(c) : S.tags.add(c);
      b.classList.toggle("on", S.tags.has(c));
      renderTagSel(); renderTagPanel(); render();
      toast(S.tags.has(c) ? `筛选 + ${TAG_NAME[c] || c}` : `筛选 − ${TAG_NAME[c] || c}`);
    };
  });

  $("modal").querySelectorAll("[data-rel]").forEach(b => {
    b.onclick = () => openModal(b.dataset.rel);
  });

  if ($("mReset")) $("mReset").onclick = () => {
    delete OV[keyOf(it)];
    saveOV();
    location.reload();
  };
  if ($("mDelete")) $("mDelete").onclick = () => {
    CUSTOM = CUSTOM.filter(x => keyOf(x) !== keyOf(it));
    saveCustom();
    delete OV[keyOf(it)];
    saveOV();
    closeModal();
    toast("已删除");
    setTimeout(() => location.reload(), 400);
  };
}

function setOv(it, patch) {
  const k = keyOf(it);
  OV[k] = Object.assign({}, OV[k] || {}, patch);
  saveOV();
  Object.assign(it, patch);
}

let MASK_GUARD = 0;

function closeModal() {
  $("mask").classList.remove("on");
  document.body.style.overflow = "";
  curId = null;
}

/* ---------- 添加条目 ---------- */
function openAdd() {
  const catOpts = Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("");
  const famOpts = Object.entries(FAMS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("");

  $("modal").innerHTML = `
    <div class="mhead" style="--g:linear-gradient(160deg,#241a4a,#0f0b1e)">
      <button class="close" id="mClose">✕</button>
      <h2>添加一条</h2>
      <div class="orig">自己想到的作品、或候选库里没有的，填进来就能打分</div>
    </div>
    <div class="mbody">
      <div class="msec">
        <h3>标题 *</h3>
        <input class="inp" id="aTitle" placeholder="例如：剑风传奇 1997">
      </div>
      <div class="msec">
        <h3>原名 / 英文名</h3>
        <input class="inp" id="aOrig" placeholder="可留空">
      </div>
      <div class="msec">
        <h3>年份</h3>
        <input class="inp" id="aYear" placeholder="例如 2024，可留空">
      </div>
      <div class="msec">
        <h3>分类</h3>
        <select class="inp" id="aCat">${catOpts}</select>
      </div>
      <div class="msec">
        <h3>家族（影响推荐判断，可先选其他）</h3>
        <select class="inp" id="aFam">${famOpts}</select>
      </div>
      <div class="msec">
        <h3>标签（逗号分隔，可留空）</h3>
        <input class="inp" id="aTags" placeholder="例如：黑暗,战斗,生存">
      </div>
      <div class="msec">
        <h3>分数（可留空，之后再打分）</h3>
        <div class="scorer" id="aScorer">
          ${SCORE_STEPS.map(v => `<button class="scorebtn" data-s="${v}">${scoreText(v)}</button>`).join("")}
          <button class="scorebtn clr on" data-s="">不打分</button>
        </div>
      </div>
      <div class="msec">
        <button class="btn primary wide" id="aSave">保存</button>
      </div>
    </div>`;

  $("mask").classList.add("on");
  document.body.style.overflow = "hidden";
  $("mClose").onclick = closeModal;

  let pick = null;
  $("aScorer").querySelectorAll(".scorebtn").forEach(b => {
    b.onclick = () => {
      pick = b.dataset.s === "" ? null : Number(b.dataset.s);
      $("aScorer").querySelectorAll(".scorebtn").forEach(x => x.classList.remove("on"));
      b.classList.add("on");
    };
  });

  $("aSave").onclick = () => {
    const t = $("aTitle").value.trim();
    if (!t) { toast("标题不能空"); return; }
    const y = $("aYear").value.trim();
    if (ALL.some(x => keyOf(x) === t + "|" + y)) { toast("这条已经有了"); return; }

    const item = {
      id: "u" + Date.now().toString(36),
      t, o: $("aOrig").value.trim(), y,
      cat: $("aCat").value,
      g: $("aTags").value.split(/[,，]/).map(s => s.trim()).filter(Boolean),
      s: pick,
      st: pick !== null ? "seen" : "none",
      fam: $("aFam").value,
      note: "",
      src: "user",
    };
    CUSTOM.push(item);
    saveCustom();
    toast("已添加：" + t);
    setTimeout(() => location.reload(), 400);
  };
}

/* ---------- 搜索 ---------- */
function bindSearch() {
  const inp = $("search");
  const wrap = $("searchWrap");
  let t = null;
  inp.oninput = () => {
    wrap.classList.toggle("has-val", inp.value.length > 0);
    clearTimeout(t);
    t = setTimeout(() => { S.q = inp.value.trim(); render(); }, 150);
  };
  $("searchClear").onclick = () => {
    inp.value = "";
    wrap.classList.remove("has-val");
    S.q = "";
    render();
    inp.focus();
  };
}

/* ---------- 排序 / 视图 ---------- */
function bindSort() {
  $("sort").onchange = e => { S.sort = e.target.value; render(); };
  $("viewTog").querySelectorAll("button").forEach(b => {
    b.onclick = () => {
      S.view = b.dataset.view;
      $("viewTog").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      render();
    };
  });
}

/* ---------- 导出 / 导入 ---------- */
function bindIO() {
  $("btnExport").onclick = () => {
    const other = loadJSON(ovKeyOf(WHO === "partner" ? "me" : "partner"), {});
    const otherSkip = loadJSON(skipKeyOf(WHO === "partner" ? "me" : "partner"), {});
    pruneSkip();
    const data = {
      version: 4,
      exported: new Date().toISOString(),
      who: WHO,
      overrides: OV,                     // 当前身份
      partnerOverrides: other,           // 另一个身份
      skip: SKIP,                        // 当前身份的跳过冷却
      partnerSkip: otherSkip,            // 另一个身份的跳过冷却
      custom: CUSTOM,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "看番图书馆_备份_" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    URL.revokeObjectURL(a.href);
    const nOther = Object.keys(other).length;
    const mineN = Object.keys(OV).length;
    const a1 = WHO === "partner" ? nOther : mineN;
    const a2 = WHO === "partner" ? mineN : nOther;
    const nSkip = Object.keys(SKIP).length + Object.keys(otherSkip).length;
    toast(`已导出 我 ${a1} 条 + 对象 ${a2} 条打分 + ${nSkip} 条跳过冷却 + ${CUSTOM.length} 条自建`);
  };

  $("btnImport").onclick = () => $("fileInput").click();
  $("fileInput").onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d.overrides && !d.custom) throw new Error("不是本系统的备份文件");
        if (d.overrides) {
          for (const [k, v] of Object.entries(d.overrides)) OV[k] = v;
          saveOV();
        }
        if (d.partnerOverrides) {
          /* 老备份（version 2）没有这个字段；有就写进另一个身份 */
          const otherKey = ovKeyOf(WHO === "partner" ? "me" : "partner");
          const cur = loadJSON(otherKey, {});
          for (const [k, v] of Object.entries(d.partnerOverrides)) cur[k] = v;
          localStorage.setItem(otherKey, JSON.stringify(cur));
        }
        if (d.skip) {
          for (const [k, v] of Object.entries(d.skip)) SKIP[k] = Math.max(SKIP[k] || 0, v);
          saveSkip();
        }
        if (d.partnerSkip) {
          const otherSkipKey = skipKeyOf(WHO === "partner" ? "me" : "partner");
          const cur = loadJSON(otherSkipKey, {});
          for (const [k, v] of Object.entries(d.partnerSkip)) cur[k] = Math.max(cur[k] || 0, v);
          localStorage.setItem(otherSkipKey, JSON.stringify(cur));
        }
        if (Array.isArray(d.custom)) {
          const keys = new Set(CUSTOM.map(keyOf));
          for (const it of d.custom) if (!keys.has(keyOf(it))) CUSTOM.push(it);
          saveCustom();
        }
        toast("导入完成，正在刷新…");
        setTimeout(() => location.reload(), 700);
      } catch (err) {
        toast("导入失败：" + err.message);
      }
    };
    r.readAsText(f);
    e.target.value = "";
  };
}

/* ---------- 抽一部 ---------- */
function bindRandom() {
  $("btnRandom").onclick = () => {
    const pool = ALL.filter(x => x.st === "none" && x.s === null && !isSkippedNow(x));
    if (!pool.length) {
      const st = skipStats();
      toast(st.n ? `可抽的都在冷却里（${st.n} 部 · 跳过=没看过）` : "没有可抽的了，去列表里加几条");
      return;
    }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openModal(pick.id);
    toast("抽到：" + pick.t);
  };
}

/* ---------- 全局刷新 ---------- */
function refreshAll() {
  renderTabs(); renderStats(); renderFilters(); render();
}

function resetAll() {
  S.cat = "all"; S.st.clear(); S.fam.clear(); S.tags.clear(); S.q = ""; S.sort = "score"; S.view = "grid";
  $("search").value = "";
  $("searchWrap").classList.remove("has-val");
  $("sort").value = "score";
  $("viewTog").querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.view === "grid"));
  renderTagSel(); renderTagPanel();
  refreshAll();
}

/* ---------- 星图标题 ----------
   现在只有一层：每颗星就是一部作品，位置完全由标签强度相似度决定，
   没有「星团 / 星系」这层人为划分，所以也没有面包屑要爬。
   标题固定，副标题报作品数与当前可见数。 */
function renderTrail(info) {
  const el = $("u2Trail");
  if (el) el.innerHTML = "";
  const ttl = $("u2Title"), sub = $("u2Sub");
  if (!ttl || !sub) return;
  ttl.textContent = "星 图";
  const shown = (typeof Universe2 !== "undefined" && Universe2.shownCount) ? Universe2.shownCount() : 0;
  const total = ALL.length;
  sub.textContent = shown && shown !== total
    ? `按标签相似度排布 · 当前显示 ${shown} / ${total} 部 · 越靠近代表标签越像`
    : `按标签相似度排布 · 共 ${total} 部 · 越靠近代表标签越像`;
}

/* ---------- 启动 ---------- */
function boot() {
  /* 给星系视图读分数覆盖层的钩子 */
  window.__ov = it => OV[keyOf(it)] || null;
  /* 跳过冷却：quiz.js 用它把「跳过 = 没看过」落盘 */
  window.__skip = {
    mark: it => markSkipped(it),
    has: it => isSkippedNow(it),
    stats: () => skipStats(),
    clear: () => clearSkip(),
    days: SKIP_DAYS,
  };
  /* 双人对比模块（coop.js）用的桥 */
  window.__coopBridge = {
    who: WHO,
    whoName: whoName,
    keyOf: keyOf,
    all: () => ALL,
    ovOf: w => loadJSON(ovKeyOf(w), {}),
    tagwFor: it => tagwFor(it),
    openModal: id => openModal(id),
    switchWho: w => switchWho(w),
    scoredCount: w => scoredCountOf(w),
  };

  refreshAll();
  renderTagSel();
  bindSearch();
  bindSort();
  bindTagFilter();
  bindIO();
  bindRandom();
  $("btnAdd").onclick = openAdd;
  $("btnQuiz").onclick = () => { if (typeof Quiz !== "undefined") Quiz.open(); };
  $("brandHome").onclick = e => { e.preventDefault(); resetAll(); };

  /* 身份切换：我 / 对象 */
  const whoBox = $("whoTog");
  if (whoBox) {
    for (const b of whoBox.querySelectorAll("[data-who]")) {
      b.classList.toggle("on", b.dataset.who === WHO);
      if (b.dataset.who !== WHO) b.classList.remove("on");
      b.onclick = () => switchWho(b.dataset.who);
    }
    whoBox.title = `当前在给「${whoName(WHO)}」打分 —— 点另一边切换`;
  }

  /* 双人对比 */
  const coopBtn = $("btnCoop");
  if (coopBtn) coopBtn.onclick = () => { if (typeof Coop !== "undefined") Coop.open(); };

  if (typeof Universe2 !== "undefined") {
    Universe2.init();
    window.__uniPath = info => renderTrail(info);
    $("u2Fit").onclick = () => {
      Universe2.reset();   /* 单层星图：只有复位 */
    };
    /* 三维 ⇄ 二维 */
    const dimBtn = $("u2Dim");
    const syncDim = () => {
      const d = Universe2.dim2;
      dimBtn.textContent = d ? "3D" : "2D";
      dimBtn.classList.toggle("on", d);
      const touch = window.matchMedia && window.matchMedia("(pointer:coarse)").matches;
      $("u2Hint").textContent = touch
        ? (d ? "二维平面图 · 单指拖动平移 · 双指缩放 · 双击放大 · 点星查看"
             : "单指拖动旋转 · 双指缩放/平移 · 双击放大 · 点星查看")
        : (d ? "二维平面图 · 拖动平移 · 滚轮缩放 · 点星查看 · 双击复位"
             : "拖动旋转视角 · Shift+拖动 平移 · 滚轮推拉镜头 · 点星查看 · 双击复位");
    };
    dimBtn.onclick = () => { Universe2.setDim(!Universe2.dim2); syncDim(); };
    syncDim();
    let spinOn = true;
    $("u2Spin").onclick = () => {
      spinOn = !spinOn;
      Universe2.setAutoSpin(spinOn);
      $("u2Spin").classList.toggle("on", spinOn);
    };
    $("u2Spin").classList.add("on");
    $("u2Axes").onclick = () => {
      const p = $("u2Panel");
      p.classList.toggle("on");
      if (p.classList.contains("on") && !p.dataset.filled) {
        p.dataset.filled = "1";
        $("u2AxisList").innerHTML = (typeof Atoms2 !== "undefined" ? `<div class="ax-row hero"><span class="ax-n">标签重合</span>
            <span class="ax-bar"><i style="width:${Math.round((Atoms2.TAG_W || 0.6) * 100)}%"></i></span>
            <span class="ax-w">${(Atoms2.TAG_W || 0.6).toFixed(2)}</span></div>` : "")
          + Atoms2.AXES
          .slice().sort((a, b) => b.w - a.w)
          .map(a => `<div class="ax-row"><span class="ax-n">${a.n}</span>
            <span class="ax-bar"><i style="width:${Math.round(a.w / 1.6 * 100)}%"></i></span>
            <span class="ax-w">${a.w.toFixed(2)}</span></div>`).join("");
      }
    };
  }

  $("mask").onclick = e => {
    if (e.target.id !== "mask") return;
    if (Date.now() - MASK_GUARD < 300) return;   /* 刚打开，忽略同一手势 */
    closeModal();
  };
  document.addEventListener("keydown", e => {
    const keyOpen = $("mask").classList.contains("on");
    if (e.key === "Escape") closeModal();
    /* 星图里 Esc / Backspace 复位视角（弹层开着时先关弹层） */
    if (!keyOpen && typeof Universe2 !== "undefined" && S.view === "universe"
        && (e.key === "Backspace" || e.key === "Escape")) {
      e.preventDefault();
      Universe2.reset();
      return;
    }
    /* 弹层里 0~9 快速打分：1=5星 2=4.5 3=4 4=3.5 5=3 6=2.5 7=2 8=1.5 9=1 0=0.5 */
    if (keyOpen && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tk = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].indexOf(e.key);
      if (tk >= 0) {
        const all = $("mScorer") ? $("mScorer").querySelectorAll(".scorebtn[data-s]:not([data-s=''])") : null;
        const btn = all && all[tk];
        if (btn) { e.preventDefault(); btn.click(); return; }
      }
      if (e.key === "ArrowLeft" && $("mPrev")) { e.preventDefault(); $("mPrev").click(); return; }
      if (e.key === "ArrowRight" && $("mNext")) { e.preventDefault(); $("mNext").click(); return; }
    }
    if (e.key === "/" && document.activeElement !== $("search")) {
      e.preventDefault();
      $("search").focus();
    }
    if (e.key === "r" && keyOpen === false && (e.metaKey || e.ctrlKey) === false && document.activeElement === document.body) {
      $("btnRandom").click();
    }
  });
}

boot();
