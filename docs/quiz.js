/* ============================================================
   quiz.js — 打分模式（游戏化，不是任务化）
   ------------------------------------------------------------
   设计依据（Nir Eyal《Hooked》四步 + Fogg B=MAT）：
     1. Trigger   ：顶栏常驻「打分模式」按钮 + 结束页写「还差 N 部解锁画像」
     2. Action    ：门槛压到极低 —— 一张卡、九个键、不用找、不用开弹层
     3. Variable Reward：
          · 即时反馈：分数色爆发 + 卡片飞出（猎物型的"手感掉落"）
          · 系统预测对比：我猜 4.2 / 你打 4.5（变比率，最勾人的一种）
          · 连击 streak：连续打分不断 → 每 5 连给一张「风味卡」
          · 意外发现：偶尔弹出"它跟你打过 5 分的 X 有 4 个共同标签"
     4. Investment：本轮进度条 + 累计已打分 + 段位 + 下一轮种子（差几部解锁）
   对外： Quiz.open() / Quiz.close()
   ============================================================ */
(function (global) {
"use strict";

const KEYS = [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5];
const KEYLBL = ["5", "4.5", "4", "3.5", "3", "2.5", "2", "1.5", "1", "0.5"];
/* 键盘位：1 = 最左边（神作 5星），0 = 最右边（0.5 星）。跟按钮上标的小数字一致 */
const KEYPOS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const SESSION_MAX = 10;

const Q = {
  on: false,
  queue: [],
  idx: 0,
  sum: 0,
  n: 0,
  streak: 0,
  bestStreak: 0,
  scored: [],        /* 本轮已打分 {t, s, guess} */
  skipped: 0,        /* 本轮跳过部数（= 没看过） */
  skippedList: [],   /* 本轮跳过的标题 */
  phase: "start",    /* start | card | end */
  guard: 0
};

/* ---------- 工具 ---------- */
function el(id) { return document.getElementById(id); }
function txt(s) { return String(s == null ? "" : s); }
function esc2(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function has(fn) { return typeof fn === "function"; }

/* ---------- 跳过冷却 ----------
   用户 2026-11-26 明确：打分时「跳过」== 没看过，
   并且一段时间内不要再把这部推回来。冷却逻辑住在 app.js，
   这里只调用（window.__skip）。没有它时退化为"本次会话内不再出现"。 */
const SKIP_LOCAL = new Set();   /* 兜底：app.js 未提供接口时，本轮/本次会话内不再出现 */

function skipApi() { return global.__skip || null; }

function isCooling(it) {
  const api = skipApi();
  if (api) return api.has(it);
  return SKIP_LOCAL.has(it.id);
}

function markCooling(it) {
  const api = skipApi();
  if (api) api.mark(it);
  else SKIP_LOCAL.add(it.id);
}

function skipDays() {
  const api = skipApi();
  return api ? api.days : 14;
}

/* ---------- 预测：标签重合最近的 6 部已打分作品，加权平均 ---------- */
function myTags(id) {
  if (typeof TAGS_OF !== "undefined" && TAGS_OF.get) return TAGS_OF.get(id) || [];
  return [];
}
function predict(it) {
  if (typeof ALL === "undefined") return null;
  const mine = myTags(it.id);
  if (!mine.length) return null;
  const set = new Set(mine);
  const cands = [];
  for (const x of ALL) {
    if (x.s === null || x.s === undefined) continue;
    if (x.id === it.id) continue;
    const ts = myTags(x.id);
    if (!ts.length) continue;
    let hit = 0;
    for (const c of ts) if (set.has(c)) hit++;
    if (!hit) continue;
    cands.push({ x, sc: hit / Math.sqrt(ts.length * mine.length) });
  }
  if (!cands.length) return null;
  cands.sort((a, b) => b.sc - a.sc);
  const top = cands.slice(0, 6);
  let w = 0, s = 0;
  for (const t of top) { w += t.sc; s += t.sc * Number(t.x.s); }
  if (w <= 0) return null;
  return { score: Math.round((s / w) * 10) / 10, from: top[0].x.t, top };
}
/* 找一部"跟你给这个分最像的" */
function twinOf(it, score) {
  if (typeof ALL === "undefined") return null;
  const mine = myTags(it.id);
  const set = new Set(mine);
  let best = null;
  for (const x of ALL) {
    if (x.s === null || x.s === undefined) continue;
    if (x.id === it.id) continue;
    if (Math.abs(Number(x.s) - score) > 0.01) continue;
    let hit = 0;
    for (const c of myTags(x.id)) if (set.has(c)) hit++;
    if (hit >= 2 && (!best || hit > best.hit)) best = { t: x.t, hit };
  }
  return best;
}

/* ---------- 池子 ---------- */
function pool() {
  if (typeof ALL === "undefined") return [];
  /* 跳过（= 没看过）的条目在冷却期内不进池子 */
  const left = ALL.filter(x => (x.s === null || x.s === undefined) && !isCooling(x));
  /* 优先"没定位过"的；打乱后再取，保证每次进来都不一样 */
  const arr = left.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr.slice(0, SESSION_MAX);
}

function totalScored() {
  if (typeof ALL === "undefined") return { done: 0, all: 0 };
  let d = 0;
  for (const x of ALL) if (x.s !== null && x.s !== undefined) d++;
  return { done: d, all: ALL.length };
}

function rankOf(avg) {
  if (avg >= 4.85) return { n: "神作鉴定器", d: "几乎不给低分，5 分档是你的舒适区" };
  if (avg >= 4.4) return { n: "重度心动体", d: "容易被打动，偏爱强情绪与强结构" };
  if (avg >= 3.9) return { n: "稳健评审", d: "分数集中在中上段，判断有情有据" };
  if (avg >= 3.3) return { n: "冷静观察者", d: "好就是好，套路就是套路，不轻易给满分" };
  return { n: "铁面判官", d: "标准抬得很高，能进你 5 分档的都是硬货" };
}

/* ---------- 界面 ---------- */
function shell(inner) {
  const box = el("quiz");
  box.innerHTML = inner;
  box.classList.add("on");
  document.body.style.overflow = "hidden";
}

function close() {
  Q.on = false;
  Q.phase = "start";
  const box = el("quiz");
  box.classList.remove("on");
  box.innerHTML = "";
  document.body.style.overflow = "";
  if (has(global.refreshAll)) global.refreshAll();
}

/* ---- 开始页 ---- */
function screenStart() {
  Q.phase = "start";
  const t = totalScored();
  const left = t.all - t.done;
  const remain = Math.max(0, 50 - (t.done % 50));
  const api = skipApi();
  const st = api ? api.stats() : { n: SKIP_LOCAL.size, days: 14, soonest: null };
  const cooling = st.n;
  const coolTxt = cooling
    ? `<div class="qz-cool">有 <b>${cooling}</b> 部在冷却期（你跳过 = 没看过）${st.soonest != null ? ` · 最快 ${st.soonest} 天后回来` : ""}
         <button class="qz-link" id="qzUncool">提前放回来</button></div>`
    : "";
  shell(`
    <div class="qz-stage">
      <div class="qz-top">
        <span class="qz-brand">打分模式</span>
        <button class="qz-x" id="qzClose">✕</button>
      </div>
      <div class="qz-start">
        <div class="qz-start-h">一张一张过</div>
        <div class="qz-start-s">按 <b>1</b>~<b>9</b> 给分 · <b>空格</b> 跳过 · 一轮 ${SESSION_MAX} 部，随时退出不掉进度</div>
        <div class="qz-meta">
          <div class="qz-m"><i>${t.done}</i><span>已打分</span></div>
          <div class="qz-m"><i>${left}</i><span>待打分</span></div>
          <div class="qz-m"><i>${remain}</i><span>再解锁画像</span></div>
        </div>
        ${coolTxt}
        <button class="qz-go" id="qzGo">开始（Enter）</button>
        <div class="qz-tip">跳过 = 没看过，${skipDays()} 天内不再推给你；分数会立刻存下，跳出中途也不会丢</div>
      </div>
    </div>`);
  el("qzClose").onclick = close;
  el("qzGo").onclick = startSession;
  const un = el("qzUncool");
  if (un && api) un.onclick = () => { api.clear(); screenStart(); };
}

/* ---- 开局 ---- */
function startSession() {
  Q.queue = pool();
  if (!Q.queue.length) {
    const api0 = skipApi();
    const st0 = api0 ? api0.stats() : { n: SKIP_LOCAL.size, days: 14, soonest: null };
    /* 口径要和 pool() 对齐：只看分数为空，不管状态 */
    const unscored = (typeof ALL !== "undefined")
      ? ALL.filter(x => x.s === null || x.s === undefined) : [];
    const coolingN = unscored.filter(x => isCooling(x)).length;
    const head = coolingN > 0 ? "都在冷却里" : "都打完了";
    const body = coolingN > 0
      ? `还剩 <b>${unscored.length}</b> 部没打分，其中 <b>${coolingN}</b> 部是你刚跳过的（跳过 = 没看过）—— 冷却 ${st0.days} 天后再推给你。${st0.soonest != null ? `最快 <b>${st0.soonest}</b> 天后回来。` : ""}`
      : "库里的条目都已经有分数了。可以「添加一条」再加新作品。";
    const showUncool = coolingN > 0;
    shell(`<div class="qz-stage"><div class="qz-top"><span class="qz-brand">打分模式</span>
      <button class="qz-x" id="qzClose">✕</button></div>
      <div class="qz-start"><div class="qz-start-h">${head}</div>
      <div class="qz-start-s">${body}</div>
      ${showUncool ? `<button class="qz-mini" id="qzUncool2">提前放回来</button>` : ""}</div></div>`);
    el("qzClose").onclick = close;
    const u2 = el("qzUncool2");
    if (u2 && api0) u2.onclick = () => { api0.clear(); startSession(); };
    return;
  }
  Q.idx = 0; Q.sum = 0; Q.n = 0; Q.streak = 0; Q.bestStreak = 0; Q.scored = [];
  Q.skipped = 0; Q.skippedList = [];
  Q.phase = "card";
  renderCard();
}

/* ---- 单张卡 ---- */
function renderCard() {
  const it = Q.queue[Q.idx];
  if (!it) return finish();
  Q.phase = "card";

  const guess = predict(it);
  Q.guess = guess ? guess.score : null;

  const src = has(global.coverSrc) ? global.coverSrc(it) : null;
  const art = `<div class="qz-charq">${esc2(it.t.slice(0, 1))}</div>` +
    (src ? `<img class="qz-img" src="${esc2(src)}" alt="" onerror="this.style.display='none'">` : "");
  const tags = (myTags(it.id) || []).slice(0, 8)
    .map(c => `<span class="qz-tag">${esc2((typeof TAG_DEF !== "undefined" && TAG_DEF[c]) || c)}</span>`).join("");

  const prog = Math.round((Q.idx / Q.queue.length) * 100);

  shell(`
    <div class="qz-stage">
      <div class="qz-top">
        <span class="qz-brand">打分模式</span>
        <div class="qz-prog"><i style="width:${prog}%"></i></div>
        <span class="qz-count">${Q.idx + 1} / ${Q.queue.length}</span>
        <button class="qz-x" id="qzClose">✕</button>
      </div>

      <div class="qz-body">
        <div class="qz-card" id="qzCard">
          <div class="qz-art">${art}</div>
          <div class="qz-info">
            <div class="qz-title">${esc2(it.t)}</div>
            <div class="qz-sub">${esc2(it.y || "—")} · ${catName(it.cat)}${it.o ? " · " + esc2(it.o) : ""}</div>
            <div class="qz-tags">${tags}</div>
            ${guess ? `<div class="qz-guess">我猜你给 <b>${guess.score}</b> 分<span>（离它最近的是「${esc2(guess.from)}」）</span></div>` : ""}
          </div>
        </div>

        <div class="qz-keys">
          ${KEYS.map((v, i) => `<button class="qz-k k${String(v).replace(".", "")}" data-v="${v}">
            <i class="qz-cap">${KEYPOS[i]}</i><b>${KEYLBL[i]}</b><span>${keyWord(v)}</span></button>`).join("")}
        </div>
        <div class="qz-row">
          <button class="qz-mini" id="qzSkip" title="跳过 = 没看过，${skipDays()} 天内不再推给你">跳过 · 没看过（空格）</button>
          <div class="qz-streak" id="qzStreak">${Q.streak >= 2 ? "连续 " + Q.streak : ""}</div>
        </div>
      </div>

      <div class="qz-fly" id="qzFly"></div>
    </div>`);
  el("qzClose").onclick = close;
  el("qzSkip").onclick = skip;
  el("quiz").querySelectorAll(".qz-k").forEach(b => {
    b.onclick = () => score(Number(b.dataset.v), b);
  });
}

function catName(c) {
  const m = { anime: "动画剧集", manga: "漫画", afilm: "动画电影", west: "欧美动画", drama: "剧集", film: "电影" };
  return m[c] || c;
}
function keyWord(v) {
  if (v >= 5) return "神作";
  if (v >= 4.5) return "极好";
  if (v >= 4) return "好";
  if (v >= 3.5) return "还行";
  if (v >= 3) return "一般";
  if (v >= 2.5) return "偏弱";
  if (v >= 2) return "差";
  if (v >= 1.5) return "很差";
  if (v >= 1) return "很糟";
  if (v > 0) return "难以忍受";
  return "否决";
}

/* ---- 打分 ---- */
function score(v, btn) {
  if (Q.phase !== "card") return;
  if (Q.queue[Q.idx]) Q.doneKeys.add(brKey(Q.queue[Q.idx]));
  const it = Q.queue[Q.idx];
  if (!it) return;

  /* 写盘：跟主界面同一套覆盖层 */
  if (has(global.setOv)) global.setOv(it, { s: v, st: "seen" });
  else if (typeof OV !== "undefined") {
    const k = typeof keyOf === "function" ? keyOf(it) : it.t + "|" + it.y;
    OV[k] = Object.assign({}, OV[k] || {}, { s: v, st: "seen" });
    if (typeof saveOV === "function") saveOV();
    it.s = v; it.st = "seen";
  }

  Q.sum += v; Q.n++;
  Q.streak++; if (Q.streak > Q.bestStreak) Q.bestStreak = Q.streak;
  const twin = twinOf(it, v);
  Q.scored.push({ t: it.t, s: v, guess: Q.guess });

  Q.phase = "flying";
  /* 即时反馈：卡片按分数方向飞走 + 色块炸开 */
  const card = el("qzCard");
  const dir = v >= 4 ? 1 : v >= 3 ? 0 : -1;
  if (card) {
    card.classList.add("fly");
    card.style.setProperty("--dx", (dir * 220) + "px");
    card.style.setProperty("--rot", (dir * 9) + "deg");
  }
  if (btn) btn.classList.add("hit");

  const fly = el("qzFly");
  if (fly) {
    const msgs = [];
    if (Q.guess !== null && Q.guess !== undefined) {
      const d = v - Q.guess;
      if (Math.abs(d) <= 0.01) msgs.push("猜中了 · 完全一致");
      else if (Math.abs(d) >= 1) msgs.push("我猜 " + Q.guess + "，差得远，记下这条");
      else msgs.push("我猜 " + Q.guess + "，接近");
    }
    if (twin) msgs.push("跟「" + twin.t + "」同一档 · 共 " + twin.hit + " 个标签");
    if (Q.streak > 0 && Q.streak % 5 === 0) msgs.push("连续 " + Q.streak + " 部 · 手感回来了");
    fly.innerHTML = `<div class="qz-pop g${String(v).replace(".", "")}">
      <b>${keyWord(v)} ${v}</b>${msgs.length ? `<i>${esc2(msgs[0])}</i>` : ""}</div>`;
    fly.classList.add("on");
    setTimeout(() => fly.classList.remove("on"), 620);
  }

  setTimeout(() => {
    Q.idx++;
    if (Q.idx >= Q.queue.length) finish();
    else renderCard();
  }, 380);
}

/* 跳过 == 没看过：状态写 none（不进"看过"统计），并进入冷却期，不再立刻推回来 */
function skip() {
  if (Q.phase !== "card") return;
  const it = Q.queue[Q.idx];
  Q.streak = 0;

  if (it) {
    /* 跳过 = 没看过：状态落成"未看"。
       但如果用户已经手动标了"在看 / 想看"，那是更明确的信息，不能被跳过冲掉。 */
    const keep = (it.st === "watching" || it.st === "want") ? it.st : "none";
    if (has(global.setOv)) global.setOv(it, { st: keep, s: null });
    markCooling(it);
    Q.skipped = (Q.skipped || 0) + 1;
    Q.skippedList.push(it.t);

    const fly = el("qzFly");
    if (fly) {
      fly.innerHTML = `<div class="qz-pop gskip"><b>跳过 · 没看过</b>
        <i>${skipDays()} 天内不再推给你</i></div>`;
      fly.classList.add("on");
      setTimeout(() => fly.classList.remove("on"), 560);
    }
  }

  setTimeout(() => {
    Q.idx++;
    if (Q.idx >= Q.queue.length) finish();
    else renderCard();
  }, it ? 260 : 0);
}

/* ---- 结算 ---- */
function finish() {
  Q.phase = "end";
  const avg = Q.n ? Math.round((Q.sum / Q.n) * 100) / 100 : 0;
  const r = rankOf(avg);
  const best = Q.scored.slice().sort((a, b) => b.s - a.s)[0];
  const worst = Q.scored.slice().sort((a, b) => a.s - b.s)[0];
  const t = totalScored();
  const left = t.all - t.done;
  const remain = Math.max(0, 50 - (t.done % 50));

  const hits = Q.scored.filter(x => x.guess !== null && x.guess !== undefined &&
    Math.abs(x.guess - x.s) <= 0.01).length;

  shell(`
    <div class="qz-stage">
      <div class="qz-top">
        <span class="qz-brand">本轮结束</span>
        <button class="qz-x" id="qzClose">✕</button>
      </div>
      <div class="qz-end">
        <div class="qz-rank">${esc2(r.n)}</div>
        <div class="qz-rank-d">${esc2(r.d)}</div>
        <div class="qz-stats">
          <div class="qz-m"><i>${Q.n}</i><span>本轮打分</span></div>
          <div class="qz-m"><i>${avg || "—"}</i><span>本轮均分</span></div>
          <div class="qz-m"><i>${Q.bestStreak}</i><span>最长连击</span></div>
          <div class="qz-m"><i>${hits}</i><span>猜中</span></div>
          ${Q.skipped ? `<div class="qz-m"><i>${Q.skipped}</i><span>跳过·没看过</span></div>` : ""}
        </div>
        ${best ? `<div class="qz-line">最高：<b>${esc2(best.t)}</b> ${best.s} 分</div>` : ""}
        ${worst && worst.s <= 3.5 ? `<div class="qz-line">最低：<b>${esc2(worst.t)}</b> ${worst.s} 分</div>` : ""}
        ${Q.skipped ? `<div class="qz-line">跳过 ${Q.skipped} 部（= 没看过），已放进 ${skipDays()} 天冷却</div>` : ""}
        <div class="qz-seed">已打分 ${t.done} / ${t.all} · 再打 <b>${remain}</b> 部解锁一段新画像</div>
        <div class="qz-btns">
          <button class="qz-go" id="qzAgain">再来一轮（Enter）</button>
          <button class="qz-mini" id="qzDone">回去看看（Esc）</button>
        </div>
      </div>
    </div>`);
  el("qzClose").onclick = close;
  el("qzDone").onclick = close;
  el("qzAgain").onclick = startSession;
}

/* ---------- 键盘 ---------- */
function onKey(e) {
  if (!Q.on) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;

  if (k === "Escape") { e.preventDefault(); close(); return; }

  if (Q.phase === "start" || Q.phase === "end") {
    if (k === "Enter") { e.preventDefault(); startSession(); }
    return;
  }
  if (Q.phase !== "card") return;

  const i = KEYPOS.indexOf(k);
  if (i >= 0) {
    e.preventDefault();
    const btns = el("quiz").querySelectorAll(".qz-k");
    score(KEYS[i], btns[i]);
    return;
  }
  if (k === " " || k === "Spacebar") { e.preventDefault(); skip(); }
}

/* ---------- 对外 ---------- */
function open() {
  if (Q.on) return;
  Q.on = true;
  /* 关掉可能开着的弹层/标签面板/星系图，避免打架 */
  if (has(global.closeModal)) global.closeModal();
  if (typeof window.__closeTagPanel === "function") window.__closeTagPanel();
  screenStart();
  setTimeout(() => { const b = el("qzGo"); if (b) b.focus(); }, 30);
}

global.Quiz = { open: open, close: close, get state() { return Q; } };

document.addEventListener("keydown", onKey);
})(window);
