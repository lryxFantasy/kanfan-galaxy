/* ============================================================
   看番银河系 · 双人模式（Coop）
   ------------------------------------------------------------
   两个人各自打分完全隔离在 watchlib.v1 / watchlib.p2.v1 里，
   这里只做"读两边 + 算对比"，不写任何人的分。

   三块：
   1. 星团对比  —— 每个星团两人各自的平均分 / 高分率 / 共同指数
   2. 都爱看的  —— 谁都没打过、但两边口味都指向它（预测分取两人的较小值）
   3. 分歧榜    —— 两人都打过、但分数差得最多的
   ============================================================ */
(function (global) {
  "use strict";

  const B = () => global.__coopBridge;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { tab: "clusters", open: false };

  /* ---------- 读取两边 ----------
     重要：「我」的分不只在 localStorage 里。
     data.js 里有 58 部权威基线分，统计条那个「我的打分」
     数的是合并后的 ALL（基线 + 覆盖层）。以前 coop 只读覆盖层，
     所以那 58 部全丢了 —— 两边数字对不上就是这个原因。
     现在把「我」合成一张同形状的映射（keyOf → {s}），下游代码一行不用改。 */
  function profiles() {
    const br = B();
    if (!br) return null;
    const all = br.all();
    const rawMe = br.ovOf("me") || {};
    const rawPa = br.ovOf("partner") || {};
    /* me：先铺基线分（来自合并后的 it.s），再用覆盖层盖上去 */
    const ovMe = {};
    for (const it of all) {
      if (it.s !== null && it.s !== undefined) ovMe[br.keyOf(it)] = { s: it.s };
    }
    for (const k in rawMe) {
      const v = rawMe[k];
      if (!v) continue;
      if (v.s === null) delete ovMe[k];          /* 显式清除（跳过 = 没看过） */
      else if (v.s !== undefined) ovMe[k] = Object.assign({}, ovMe[k], v);
      else if (ovMe[k]) ovMe[k] = Object.assign({}, ovMe[k], v);
      else ovMe[k] = v;
    }
    const ovPa = rawPa;
    const sOf = (ov, it) => {
      const v = ov[br.keyOf(it)];
      return v && v.s !== undefined ? v.s : null;
    };
    return { br: br, all: all, ovMe: ovMe, ovPa: ovPa, sOf: sOf, rawMe: rawMe };
  }

  /* ---------- 口味画像：从"我喜欢的"里抽标签权重 ----------
     喜欢程度用 (s - 3.2) 做权重，4.5/5 才会贡献明显分量。 */
  function taste(ov, all, keyOf, tagwFor) {
    const acc = new Map();
    let n = 0;
    for (const it of all) {
      const v = ov[keyOf(it)];
      const s = v && v.s !== undefined ? v.s : null;
      if (s === null || s < 4) continue;
      n++;
      const w = (s - 3.2) / 1.8;              /* 4 分=0.44，5 分=1.0 */
      const tw = tagwFor(it);
      if (!tw) continue;
      for (const c in tw) acc.set(c, (acc.get(c) || 0) + w * (tw[c] / 100));
    }
    const arr = [...acc.entries()].sort((a, b) => b[1] - a[1]);
    const top = arr.slice(0, 14).map(([c]) => c);
    /* 归一化成单位向量，方便做余弦 —— 用"命中占比"会让标签多的大片天然吃亏 */
    const unit = new Map();
    let n2 = 0;
    for (const [c, v] of arr) n2 += v * v;
    const norm = Math.sqrt(n2) || 1;
    for (const [c, v] of arr) unit.set(c, v / norm);
    return { acc, unit, top, norm, n };
  }

  /* 某部作品对某个画像的匹配度 0~1（余弦） */
  function fit(t, it, tagwFor) {
    const tw = tagwFor(it);
    if (!tw || !t.norm) return 0;
    if (!fit._cache) fit._cache = new WeakMap();
    let arr = fit._cache.get(it);
    if (!arr) {
      const a = [];
      let n2 = 0;
      for (const c in tw) { const w = tw[c] / 100; a.push([c, w]); n2 += w * w; }
      const norm = Math.sqrt(n2) || 1;
      for (const p of a) p[1] /= norm;
      arr = a;
      fit._cache.set(it, arr);
    }
    let dot = 0;
    for (const [c, w] of arr) {
      const v = t.unit.get(c);
      if (v) dot += w * v;
    }
    return Math.max(0, Math.min(1, dot));
  }
  /* 0~1 → 1~5 分的直觉刻度。余弦 0.35 左右已经算"对味"，0.6 就是很像了。 */
  const toScore = f => Math.max(1, Math.min(5, 2.05 + f * 4.5));

  /* ---------- 参数归一 ----------
     允许 clusterStats(P) / clusterStats(P, 30) / clusterStats(P, tMe, tPa) 三种写法，
     第二种里那个 30 是 limit，别被当成画像。 */
  function tastesOf(P, tMe, tPa, limit) {
    let lim = limit;
    if (typeof tMe === "number") { lim = tMe; tMe = null; tPa = null; }
    if (typeof tPa === "number") { lim = tPa; tPa = null; }
    if (!tMe) tMe = taste(P.ovMe, P.all, P.br.keyOf, P.br.tagwFor);
    if (!tPa) tPa = taste(P.ovPa, P.all, P.br.keyOf, P.br.tagwFor);
    return { tMe, tPa, lim };
  }

  /* ---------- 标签维度统计 ----------
     以前按 k-means 星团聚，但星团是硬分组、播种决定成员，用户觉得"乱分"。
     现在改成按**标签本身**聚合：遍历每部作品的标签强度，取两人合起来最有区分度
     的那些标签（有足够样本），逐标签算两人平均分与共同指数。
     这样出来的表格是「哪些调性两个人都吃」—— 标签是客观属性，不用猜。 */
  function topicStats(P, tMe, tPa) {
    const _t0 = tastesOf(P, tMe, tPa); tMe = _t0.tMe; tPa = _t0.tPa;
    const br = P.br;
    const tagw = br.tagwFor;
    const MIN_W = 55;          /* 标签强度低于这个就不算这部片的标签 */
    const MIN_N = 3;           /* 至少 3 部作品共有，才有统计意义 */
    const acc = new Map();     /* code -> {rows:[], sumW:0} */
    for (const it of P.all) {
      const w = tagw(it);
      if (!w) continue;
      for (const k in w) {
        const v = w[k];
        if (!(v >= MIN_W)) continue;
        let e = acc.get(k);
        if (!e) { e = { rows: [], sumW: 0 }; acc.set(k, e); }
        e.rows.push(it);
        e.sumW += v;
      }
    }
    const pick = (ov, rows) => {
      let n = 0, sum = 0, hi = 0;
      for (const it of rows) {
        const v = ov[br.keyOf(it)];
        const s2 = v && v.s !== undefined ? v.s : null;
        if (s2 === null) continue;
        n++; sum += s2;
        if (s2 >= 4.5) hi++;
      }
      return { n, avg: n ? sum / n : null, hi };
    };
    const out = [];
    for (const [code, e] of acc) {
      const rows = e.rows;
      if (rows.length < MIN_N) continue;
      const me = pick(P.ovMe, rows), pa = pick(P.ovPa, rows);
      if (!me.n && !pa.n) continue;
      let joint = null, only = null;
      if (me.avg !== null && pa.avg !== null) {
        const cov = Math.min(1, Math.min(me.n, pa.n) / 4);
        joint = Math.min(me.avg, pa.avg) * (0.55 + 0.45 * cov);
      } else {
        /* 只有一边有分。先看另一边有没有画像（t.n > 0），
           没有的话推测出来全是同一个常数（排序毫无意义），
           那就直接按有数据那一边的平均分排，并标注 only。 */
        const other = me.avg === null ? "me" : "pa";
        const t = other === "me" ? tMe : tPa;
        const mineAvg = other === "me" ? pa.avg : me.avg;
        if (t && t.n > 0) {
          let sum = 0, k = 0;
          for (const it of rows) {
            const ov = other === "me" ? P.ovMe : P.ovPa;
            const v = ov[br.keyOf(it)];
            if (v && v.s !== undefined && v.s !== null) continue;
            sum += toScore(fit(t, it, tagw)); k++;
          }
          if (k) {
            const guess = sum / k;
            joint = Math.min(mineAvg !== null ? mineAvg : guess, guess) * 0.72;
          }
        } else if (mineAvg !== null) {
          joint = mineAvg;
          only = other;
        }
      }
      if (joint === null) continue;
      out.push({ code: code, name: codeName(code), total: rows.length, avgW: e.sumW / rows.length, me: me, pa: pa, joint: joint, only: only });
    }
    out.sort(function (a, b) { return b.joint - a.joint || b.total - a.total; });
    return out.slice(0, 16);
  }
  function codeName(code) {
    if (typeof TAG_DEF !== "undefined" && TAG_DEF[code]) return TAG_DEF[code];
    if (typeof TAG_LOOKUP !== "undefined" && TAG_LOOKUP[code]) return TAG_LOOKUP[code];
    return code;
  }
  /* 兼容旧名字（导出里还挂着 clusterStats） */
  function clusterStats(P, tMe, tPa) {
    if (typeof GALAXY === "undefined") return [];
    const _t = tastesOf(P, tMe, tPa); tMe = _t.tMe; tPa = _t.tPa;
    const br = P.br;
    const byKey = new Map();
    for (const it of P.all) byKey.set(it.t, it);
    /* 别名也能落到主条目 */
    const lookup = t => byKey.get(t) || (typeof ALIAS2KEY !== "undefined" && ALIAS2KEY[t] ? byKey.get(ALIAS2KEY[t]) : null);

    return GALAXY.clusters.map(c => {
      const rows = c.members.map(lookup).filter(Boolean);
      const pick = (ov) => {
        let n = 0, sum = 0, hi = 0;
        for (const it of rows) {
          const v = ov[br.keyOf(it)];
          const s = v && v.s !== undefined ? v.s : null;
          if (s === null) continue;
          n++; sum += s;
          if (s >= 4.5) hi++;
        }
        return { n, avg: n ? sum / n : null, hi };
      };
      const me = pick(P.ovMe), pa = pick(P.ovPa);
      /* 共同指数：两人都打过分才可信；用较小平均分（都爱才高），再乘覆盖度 */
      let joint = null;
      if (me.avg !== null && pa.avg !== null) {
        const cov = Math.min(1, Math.min(me.n, pa.n) / 4);
        joint = Math.min(me.avg, pa.avg) * (0.55 + 0.45 * cov);
      } else {
        /* 只有一边打过分：用共同口味对未打分那一边做推测 */
        const other = me.avg === null ? "me" : "pa";
        const t = other === "me" ? tMe : tPa;
        let sum = 0, k = 0;
        for (const it of rows) {
          const ov = other === "me" ? P.ovMe : P.ovPa;
          const v = ov[br.keyOf(it)];
          if (v && v.s !== undefined && v.s !== null) continue;
          sum += toScore(fit(t, it, br.tagwFor)); k++;
        }
        if (k) joint = (sum / k) * 0.72;      /* 推测出来的打折，别跟实测混为一谈 */
      }
      return { c, me, pa, joint, total: rows.length };
    }).sort((a, b) => (b.joint || 0) - (a.joint || 0));
  }

  /* ---------- 都爱看的（谁都没打过分） ---------- */
  function sharedList(P, tMe, tPa, limit) {
    const _t = tastesOf(P, tMe, tPa, limit);
    tMe = _t.tMe; tPa = _t.tPa;
    if (typeof limit !== "number") limit = _t.lim || 24;
    const br = P.br;
    const out = [];
    for (const it of P.all) {
      const a = P.ovMe[br.keyOf(it)], b = P.ovPa[br.keyOf(it)];
      const sa = a && a.s !== undefined ? a.s : null;
      const sb = b && b.s !== undefined ? b.s : null;
      if (sa !== null && sb !== null) continue;          /* 都打过分 → 不在这里出现 */
      if (sa !== null && sa < 3) continue;               /* 我明确不喜欢 → 不推 */
      if (sb !== null && sb < 3) continue;
      const pa = toScore(fit(tMe, it, br.tagwFor));
      const pb = toScore(fit(tPa, it, br.tagwFor));
      const key = Math.min(pa, pb);
      if (key < 3.4) continue;
      out.push({ it, pa, pb, key, sa, sb });
    }
    out.sort((x, y) => (y.key - x.key) || (y.pa + y.pb - x.pa - x.pb));
    return out.slice(0, limit || 24);
  }

  /* ---------- 分歧榜（两人都打过分） ---------- */
  function clashList(P, limit) {
    if (typeof limit !== "number") limit = 30;
    const br = P.br;
    const out = [];
    for (const it of P.all) {
      const a = P.ovMe[br.keyOf(it)], b = P.ovPa[br.keyOf(it)];
      const sa = a && a.s !== undefined ? a.s : null;
      const sb = b && b.s !== undefined ? b.s : null;
      if (sa === null || sb === null) continue;
      const d = Math.abs(sa - sb);
      if (d < 1) continue;
      out.push({ it, sa, sb, d });
    }
    out.sort((x, y) => y.d - x.d);
    return out.slice(0, limit || 24);
  }

  /* ---------- 一致度 ---------- */
  function agreement(P) {
    const br = P.br;
    let n = 0, sumA = 0, sumB = 0, sumAB = 0, sumA2 = 0, sumB2 = 0, same = 0;
    for (const it of P.all) {
      const a = P.ovMe[br.keyOf(it)], b = P.ovPa[br.keyOf(it)];
      const sa = a && a.s !== undefined ? a.s : null;
      const sb = b && b.s !== undefined ? b.s : null;
      if (sa === null || sb === null) continue;
      n++; sumA += sa; sumB += sb; sumAB += sa * sb; sumA2 += sa * sa; sumB2 += sb * sb;
      if (Math.abs(sa - sb) < 0.75) same++;
      }
    if (n < 2) return { n, r: null, same };
    const cov = sumAB / n - (sumA / n) * (sumB / n);
    const va = sumA2 / n - (sumA / n) ** 2, vb = sumB2 / n - (sumB / n) ** 2;
    const r = va > 0 && vb > 0 ? cov / Math.sqrt(va * vb) : null;
    return { n, r, same };
  }

  /* ---------- 渲染 ---------- */
  function bar(v) {
    if (v === null || v === undefined) return `<span class="cf-none">—</span>`;
    const pct = Math.max(2, Math.min(100, ((v - 1) / 4) * 100));
    return `<span class="cf-bar"><i style="width:${pct.toFixed(0)}%"></i></span><b class="cf-v">${v.toFixed(1)}</b>`;
  }

  function render() {
    const P = profiles();
    const host = $("coop");
    if (!P || !host) return;
    const tMe = taste(P.ovMe, P.all, P.br.keyOf, P.br.tagwFor);
    const tPa = taste(P.ovPa, P.all, P.br.keyOf, P.br.tagwFor);
    const ag = agreement(P);

    /* 口径必须和顶栏统计条一致：权威分（data.js 属于我）+ 各自覆盖层。 */
    const nMe = typeof P.br.scoredCount === "function"
      ? P.br.scoredCount("me")
      : Object.values(P.ovMe).filter(v => v && v.s !== undefined && v.s !== null).length;
    const nPa = typeof P.br.scoredCount === "function"
      ? P.br.scoredCount("partner")
      : Object.values(P.ovPa).filter(v => v && v.s !== undefined && v.s !== null).length;

    const head = `
      <div class="co-head">
        <div class="co-title">双人模式 <i>Two-Player</i></div>
        <div class="co-meta">
          <span class="co-who me">我 <b>${nMe}</b> 部</span>
          <span class="co-who pa">对象 <b>${nPa}</b> 部</span>
          <span class="co-ag">共同打过 <b>${ag.n}</b> 部${ag.r === null ? "" : ` · 一致度 <b>${(ag.r * 100).toFixed(0)}%</b>`}${ag.n ? ` · 打分接近的 ${ag.same} 部` : ""}</span>
        </div>
        <button class="co-x" id="coX" title="关闭（Esc）">✕</button>
      </div>`;

    const tabs = `
      <div class="co-tabs">
        <button data-t="clusters" class="${state.tab === "clusters" ? "on" : ""}">标签对比</button>
        <button data-t="shared" class="${state.tab === "shared" ? "on" : ""}">都爱看的</button>
        <button data-t="clash" class="${state.tab === "clash" ? "on" : ""}">分歧榜</button>
      </div>`;

    let body = "";
    if (state.tab === "clusters") {
      const stats = topicStats(P, tMe, tPa);
      body = `
        <div class="co-hint">按标签聚合（不是按星团）。每个标签取强度 ≥55 的作品，算两人各自的平均分；最后一列「共同」＝ 两个人都吃才高，只有一边打过分时是推测值（打折显示）。</div>
        <div class="co-table">
          <div class="co-tr co-th">
            <span class="co-c1">标签</span><span class="co-c2">我</span><span class="co-c3">对象</span><span class="co-c4">共同</span>
          </div>
          ${stats.map(s => {
            const meLow = s.me.n < 2, paLow = s.pa.n < 2;
            return `<div class="co-tr" data-tag="${esc(s.code)}">
              <span class="co-c1">
                <b>${esc(s.name)}</b>
                <i>${s.total} 部挂这个标签 · 我${s.me.n}/对象${s.pa.n} 已打分 · 均强度 ${s.avgW.toFixed(0)}</i>
                ${s.only ? '<u class="cf-low">只有一边有分，先按那一边排</u>' : ""}
              </span>
              <span class="co-c2">${bar(s.me.avg)}${meLow && s.me.avg !== null ? '<u class="cf-low">样本少</u>' : ""}</span>
              <span class="co-c3">${bar(s.pa.avg)}${paLow && s.pa.avg !== null ? '<u class="cf-low">样本少</u>' : ""}</span>
              <span class="co-c4 joint">${s.joint === null ? '<span class="cf-none">—</span>' : `<b>${s.joint.toFixed(2)}</b>`}</span>
            </div>`;
          }).join("")}
        </div>
        <div class="co-hint">榜单本身就能看出「哪几类调性两个人都吃」，不用点进去。</div>`;
    } else if (state.tab === "shared") {
      const list = sharedList(P, tMe, tPa, 30);
      if (!list.length) {
        body = `<div class="co-empty">还没有共同的候选。两个人都多打一些分，这里才会开始有东西。</div>`;
      } else {
        body = `
          <div class="co-hint">谁都没打过（或只有一方打得浅），但两人各自的口味都指向它。排序按「两人里较低的那个预测分」—— 都爱看才算数。</div>
          <div class="co-grid">
            ${list.map(x => `
              <div class="co-card" data-id="${esc(x.it.id)}">
                <div class="co-ct">${esc(x.it.t)}</div>
                <div class="co-cs">
                  <span class="me">我 ${x.pa.toFixed(1)}</span>
                  <span class="pa">对象 ${x.pb.toFixed(1)}</span>
                  <span class="jt">共同 ${x.key.toFixed(1)}</span>
                </div>
                <div class="co-tags">${(x.it.g || []).slice(0, 4).map(t => `<i>${esc(t)}</i>`).join("")}</div>
              </div>`).join("")}
          </div>`;
      }
    } else {
      const list = clashList(P, 30);
      if (!list.length) {
        body = `<div class="co-empty">目前没有差 1 分以上的作品 —— 要么打得还少，要么口味真的接近。</div>`;
      } else {
        body = `
          <div class="co-hint">两人都打过分、但差得最多的一批。这里最容易看出「谁喜欢什么」。</div>
          <div class="co-grid">
            ${list.map(x => `
              <div class="co-card clash" data-id="${esc(x.it.id)}">
                <div class="co-ct">${esc(x.it.t)}</div>
                <div class="co-cs">
                  <span class="me">我 ${x.sa}</span>
                  <span class="pa">对象 ${x.sb}</span>
                  <span class="jt">Δ${x.d.toFixed(1)}</span>
                </div>
              </div>`).join("")}
          </div>`;
      }
    }

    host.innerHTML = `<div class="co-panel">${head}${tabs}<div class="co-body">${body}</div></div>`;

    /* 事件 */
    $("coX").onclick = close;
    host.querySelectorAll(".co-tabs button").forEach(b => {
      b.onclick = () => { state.tab = b.dataset.t; render(); };
    });
    host.querySelectorAll(".co-card").forEach(el => {
      el.onclick = () => {
        const id = el.dataset.id;
        close();
        if (id && P.br.openModal) P.br.openModal(id);
      };
    });
    host.querySelectorAll(".co-tr[data-cid]").forEach(el => {
      el.onclick = () => {
        close();
        if (global.Universe2 && global.Universe2.enterCluster) {
          /* 先切到星系图，再钻进这个星团 */
          const btn = document.querySelector('#viewTog [data-view="universe"]');
          if (btn) btn.click();
          setTimeout(() => global.Universe2.enterCluster(el.dataset.cid), 60);
        }
      };
    });
  }

  function open() {
    const host = $("coop");
    if (!host) return;
    if (global.closeModal) global.closeModal();
    if (global.__closeTagPanel) global.__closeTagPanel();
    state.open = true;
    host.classList.add("on");
    document.body.style.overflow = "hidden";
    render();
  }
  function close() {
    const host = $("coop");
    if (!host) return;
    state.open = false;
    host.classList.remove("on");
    host.innerHTML = "";
    document.body.style.overflow = "";
  }

  document.addEventListener("keydown", e => {
    if (!state.open) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
  });

  global.Coop = { open, close, get state() { return state; }, profiles, clusterStats, topicStats, sharedList, clashList, agreement, taste, fit };
})(window);
