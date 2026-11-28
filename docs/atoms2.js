/* ============================================================
   atoms2.js — 客观属性维度 → 相似度 → 二维星图坐标
   ------------------------------------------------------------
   和 v1 的根本区别：不再用主观划分的"家族"。
   相似度 100% 来自 taxonomy.js 的 11 个可核对属性轴，
   每条轴带权重（导演/冲突类型/叙事结构最重，口碑档最轻）。

   对外： Atoms2.build(items)
   ============================================================ */
(function (global) {
"use strict";

const TOTAL_W = AXES.reduce(function (s, a) { return s + a.w; }, 0);

/* ---------- 解析属性表 ---------- */
function parseTable(text) {
  const map = new Map();
  String(text).split("\n").forEach(function (line) {
    const t = line.trim();
    if (!t || t.charAt(0) === "#") return;
    const f = t.split("|").map(function (s) { return s.trim(); });
    if (f.length < 12) return;
    map.set(f[0], f);
  });
  return map;
}

const A_SCORED = parseTable(TAXO);
const A_LIB = parseTable(TAXO_LIB);
const REC_CACHE = new Map();

function recOf(title) {
  if (REC_CACHE.has(title)) return REC_CACHE.get(title);
  const r = A_SCORED.get(title) || A_LIB.get(title) || null;
  REC_CACHE.set(title, r);
  return r;
}

/* ---------- 标签向量（tags.js：382 个标签 / 12 组） ----------
   用户 m01651 第 4 条：标签由我来设定、维度要多。
   相似度 = 共享标签的 idf 加权余弦 —— 冷门标签权重高，烂大街标签权重低。 */
const HAS_TAGS = (typeof tagsOfTitle === "function") && (typeof TAG_DEF === "object");

function tagsForItem(it) {
  if (!HAS_TAGS) return [];
  const set = new Set();
  const titles = [it.t].concat(it.alias || []);
  for (let i = 0; i < titles.length; i++) {
    const list = tagsOfTitle(titles[i]) || [];
    for (let j = 0; j < list.length; j++) set.add(list[j]);
  }
  return Array.from(set);
}

/* 标签强度（tagw.js 的 0~100）：同名兄弟取并集取大；没有强度数据的标签回落 55。
   强度不是"有没有这个标签"，而是"这个标签对这部片有多重" —— 见 tagw.js 的推导。 */
const TAGW_POW = 1.15;   /* 强度 → 权重的曲线：100 vs 85 → 1.00 vs 0.83，不再一刀切成相同 */
function tagStrengthOf(it) {
  const out = {};
  if (typeof tagwOf !== "function") {
    const codes = tagsForItem(it);
    for (let i = 0; i < codes.length; i++) out[codes[i]] = 55;
    return out;
  }
  const names = [it.t].concat(it.alias || []);
  for (let i = 0; i < names.length; i++) {
    const d = tagwOf(names[i]);
    if (!d) continue;
    for (const c in d) if (!(c in out) || d[c] > out[c]) out[c] = d[c];
  }
  /* tagw 没覆盖到的标签（少数手写条目）补个中性分，别让它们消失 */
  const codes = tagsForItem(it);
  for (let i = 0; i < codes.length; i++) if (!(codes[i] in out)) out[codes[i]] = 55;
  return out;
}

function buildTagVocab(items) {
  const dict = new Map();
  const rows = new Array(items.length);
  for (let i = 0; i < items.length; i++) {
    const st = tagStrengthOf(items[i]);
    const arr = [];
    for (const code in st) {
      let k = dict.get(code);
      if (k === undefined) { k = dict.size; dict.set(code, k); }
      const w = Math.pow(Math.max(0, Math.min(100, st[code])) / 100, TAGW_POW);
      if (w > 0) arr.push({ k: k, w: w });
    }
    rows[i] = arr;
  }
  const D = dict.size;
  const N = items.length;
  const df = new Float32Array(D);
  for (let i = 0; i < N; i++) for (let j = 0; j < rows[i].length; j++) df[rows[i][j].k] += 1;
  const idf = new Float32Array(D);
  for (let k = 0; k < D; k++) idf[k] = Math.log((N + 1) / (df[k] + 0.5));

  /* 通用标签抑制：
     "男主视角 / TV 动画 / 成人班底 / 群像" 这类标签几乎每部都有，它们只能说明
     "这是日本电视动画"，不能说明"这两部像"。只靠 idf 压不住，因为强度分很高
     （0.87 ^ 1.15 与 0.29 ^ 1.15 差 3 倍），两边强度一乘又把惩罚抵消了。
     这里按出现率再乘一个衰减：出现率 18% 以下不动，50% 以上只剩 38%。 */
  const GEN_LO = 0.18, GEN_HI = 0.50, GEN_FLOOR = 0.38;
  for (let k = 0; k < D; k++) {
    const share = df[k] / Math.max(1, N);
    let t = (share - GEN_LO) / (GEN_HI - GEN_LO);
    t = t < 0 ? 0 : (t > 1 ? 1 : t);
    if (t <= 0) continue;
    const pen = 1 - (1 - GEN_FLOOR) * t;
    for (let i = 0; i < N; i++) {
      const row = rows[i];
      for (let j = 0; j < row.length; j++) if (row[j].k === k) { row[j].w *= pen; break; }
    }
  }
  return { dict: dict, rows: rows, D: D, idf: idf, df: df };
}

function tagSimilarity(tv, N) {
  const rows = tv.rows, idf = tv.idf;
  /* 每部片的向量分量 = idf(标签) × 强度权重；余弦对强度差敏感 */
  const norms = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let j = 0; j < rows[i].length; j++) {
      const w = idf[rows[i][j].k] * rows[i][j].w;
      s += w * w;
    }
    norms[i] = Math.sqrt(s) || 1;
  }
  const inv = new Map();
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < rows[i].length; j++) {
      const k = rows[i][j].k;
      let a = inv.get(k);
      if (!a) { a = []; inv.set(k, a); }
      a.push(i);
    }
  }
  const M = new Float32Array(N * N);
  inv.forEach(function (list, k) {
    const wk = idf[k] * idf[k];
    for (let x = 0; x < list.length; x++) {
      const i = list[x];
      const wi = rows[i];
      for (let y = x + 1; y < list.length; y++) {
        const j = list[y];
        /* 同一标签在两部片里的强度权重相乘：都强才真像，一个强一个弱就只算中等 */
        let wi2 = 0, wj2 = 0;
        for (let t = 0; t < wi.length; t++) if (wi[t].k === k) { wi2 = wi[t].w; break; }
        const wj = rows[j];
        for (let t = 0; t < wj.length; t++) if (wj[t].k === k) { wj2 = wj[t].w; break; }
        const w = wk * wi2 * wj2;
        M[i * N + j] += w;
        M[j * N + i] += w;
      }
    }
  });
  for (let i = 0; i < N; i++) {
    const ni = norms[i];
    for (let j = 0; j < N; j++) {
      if (i !== j) M[i * N + j] /= (ni * norms[j]);
    }
  }
  return M;
}

/* ---------- 取值 → 整数编码（每轴独立词表） ---------- */
function buildVocab(recs) {
  const vocab = AXES.map(function () { return new Map(); });
  const lists = AXES.map(function () { return []; });
  recs.forEach(function (r) {
    if (!r) return;
    AXES.forEach(function (ax, ai) {
      const v = r[ax.i];
      if (!v || v === "-") return;
      const m = vocab[ai];
      if (!m.has(v)) { m.set(v, lists[ai].length); lists[ai].push(v); }
    });
  });
  return { vocab: vocab, lists: lists };
}

/* ---------- 编码矩阵 V: Int16Array(N * 11)，-1 表示缺失 ---------- */
function encode(recs, vocab) {
  const N = recs.length, A = AXES.length;
  const V = new Int16Array(N * A).fill(-1);
  for (let i = 0; i < N; i++) {
    const r = recs[i];
    if (!r) continue;
    for (let a = 0; a < A; a++) {
      const v = r[AXES[a].i];
      if (!v || v === "-") continue;
      const c = vocab[a].get(v);
      if (c !== undefined) V[i * A + a] = c;
    }
  }
  return V;
}

/* ---------- 相似度矩阵：同值即累加该轴权重 ---------- */
function similarity(recs, V) {
  const N = recs.length, A = AXES.length;
  const M = new Float32Array(N * N);
  for (let a = 0; a < A; a++) {
    const w = AXES[a].w;
    const groups = new Map();
    for (let i = 0; i < N; i++) {
      const c = V[i * A + a];
      if (c < 0) continue;
      let g = groups.get(c);
      if (!g) { g = []; groups.set(c, g); }
      g.push(i);
    }
    groups.forEach(function (g) {
      for (let x = 0; x < g.length; x++) {
        const i = g[x];
        for (let y = x + 1; y < g.length; y++) {
          const j = g[y];
          M[i * N + j] += w;
          M[j * N + i] += w;
        }
      }
    });
  }
  for (let i = 0; i < N * N; i++) M[i] /= TOTAL_W;
  return M;
}

/* ---------- 核中心化 ---------- */
function centerKernel(S, N) {
  const row = new Float32Array(N);
  let grand = 0;
  for (let i = 0; i < N; i++) {
    let s = 0;
    for (let j = 0; j < N; j++) s += S[i * N + j];
    row[i] = s / N;
    grand += s;
  }
  grand /= (N * N);
  const K = new Float32Array(N * N);
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      K[i * N + j] = S[i * N + j] - row[i] - row[j] + grand;
    }
  }
  return K;
}

/* ---------- 幂迭代 ---------- */
function powerIter(M, N, iters, seed) {
  const v = new Float32Array(N);
  const tmp = new Float32Array(N);
  let rnd = seed || 12345;
  for (let i = 0; i < N; i++) {
    rnd = (rnd * 1103515245 + 12345) & 0x7fffffff;
    v[i] = (rnd / 0x7fffffff) - 0.5;
  }
  let lambda = 0;
  for (let it = 0; it < iters; it++) {
    for (let i = 0; i < N; i++) {
      let s = 0;
      const base = i * N;
      for (let j = 0; j < N; j++) s += M[base + j] * v[j];
      tmp[i] = s;
    }
    let norm = 0;
    for (let i = 0; i < N; i++) norm += tmp[i] * tmp[i];
    norm = Math.sqrt(norm) || 1;
    lambda = norm;
    for (let i = 0; i < N; i++) v[i] = tmp[i] / norm;
  }
  return { v: v, lambda: lambda };
}

/* ---------- 光谱嵌入：前两个主成分 ---------- */
function spectral(S, N) {
  const K = centerKernel(S, N);
  const e1 = powerIter(K, N, 160, 987654321);
  const K2 = Float32Array.from(K);
  const l1 = e1.lambda;
  for (let i = 0; i < N; i++) {
    const vi = e1.v[i] * l1;
    if (!vi) continue;
    for (let j = 0; j < N; j++) K2[i * N + j] -= vi * e1.v[j];
  }
  const e2 = powerIter(K2, N, 160, 24681357);
  const x = new Float64Array(N), y = new Float64Array(N);
  const sx = Math.sqrt(Math.max(l1, 1e-9));
  const sy = Math.sqrt(Math.max(e2.lambda, 1e-9));
  for (let i = 0; i < N; i++) { x[i] = e1.v[i] * sx; y[i] = e2.v[i] * sy; }
  return { x: x, y: y };
}

/* ---------- 力导向精修 ---------- */
function forceLayout(x, y, N, links, opts) {
  const o = opts || {};
  const W = 1600, H = 680;
  const iterations = o.iterations || 300;
  const k = Math.sqrt((W * H) / Math.max(N, 1)) * (o.spread || 0.78);

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < N; i++) {
    if (x[i] < minX) minX = x[i];
    if (x[i] > maxX) maxX = x[i];
    if (y[i] < minY) minY = y[i];
    if (y[i] > maxY) maxY = y[i];
  }
  const dx = (maxX - minX) || 1, dy = (maxY - minY) || 1;
  const px = new Float64Array(N), py = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    px[i] = 30 + ((x[i] - minX) / dx) * (W - 60) + (Math.random() - 0.5) * 12;
    py[i] = 30 + ((y[i] - minY) / dy) * (H - 60) + (Math.random() - 0.5) * 12;
  }

  const cell = k * 2.6;
  const cols = Math.ceil(W / cell) + 2;
  const rows = Math.ceil(H / cell) + 2;
  let temp = 90;
  const dispX = new Float64Array(N), dispY = new Float64Array(N);

  for (let it = 0; it < iterations; it++) {
    dispX.fill(0); dispY.fill(0);

    const buckets = new Array(cols * rows);
    for (let i = 0; i < N; i++) {
      const cx = Math.min(cols - 1, Math.max(0, (px[i] / cell) | 0));
      const cy = Math.min(rows - 1, Math.max(0, (py[i] / cell) | 0));
      const bi = cy * cols + cx;
      if (!buckets[bi]) buckets[bi] = [];
      buckets[bi].push(i);
    }
    for (let i = 0; i < N; i++) {
      const cx = Math.min(cols - 1, Math.max(0, (px[i] / cell) | 0));
      const cy = Math.min(rows - 1, Math.max(0, (py[i] / cell) | 0));
      for (let oy = -1; oy <= 1; oy++) {
        const ry = cy + oy;
        if (ry < 0 || ry >= rows) continue;
        for (let ox = -1; ox <= 1; ox++) {
          const rx = cx + ox;
          if (rx < 0 || rx >= cols) continue;
          const b = buckets[ry * cols + rx];
          if (!b) continue;
          for (let bi = 0; bi < b.length; bi++) {
            const j = b[bi];
            if (j === i) continue;
            let vx = px[i] - px[j], vy = py[i] - py[j];
            let d2 = vx * vx + vy * vy;
            if (d2 < 1e-4) { vx = (Math.random() - 0.5) * 2; vy = (Math.random() - 0.5) * 2; d2 = 4; }
            const d = Math.sqrt(d2);
            const f = (k * k) / d;
            dispX[i] += (vx / d) * f;
            dispY[i] += (vy / d) * f;
          }
        }
      }
    }

    for (let li = 0; li < links.length; li++) {
      const a = links[li].a, b = links[li].b, s = links[li].s;
      let vx = px[b] - px[a], vy = py[b] - py[a];
      const d = Math.sqrt(vx * vx + vy * vy) || 1;
      const f = (d * d) / k * (0.30 + s * 1.7);
      vx /= d; vy /= d;
      dispX[a] += vx * f; dispY[a] += vy * f;
      dispX[b] -= vx * f; dispY[b] -= vy * f;
    }

    for (let i = 0; i < N; i++) {
      dispX[i] += (W / 2 - px[i]) * 0.013;
      dispY[i] += (H / 2 - py[i]) * 0.013;
      const dl = Math.sqrt(dispX[i] * dispX[i] + dispY[i] * dispY[i]) || 1;
      const step = Math.min(dl, temp);
      px[i] += (dispX[i] / dl) * step;
      py[i] += (dispY[i] / dl) * step;
      px[i] = Math.max(8, Math.min(W - 8, px[i]));
      py[i] = Math.max(8, Math.min(H - 8, py[i]));
    }
    temp *= 0.986;
  }

  const pos = new Float64Array(N * 2);
  for (let i = 0; i < N; i++) { pos[i * 2] = px[i]; pos[i * 2 + 1] = py[i]; }
  return pos;
}

/* ---------- 密度场 ---------- */
function density(pos, N, gw, gh) {
  gw = gw || 168; gh = gh || 72;
  const grid = new Float32Array(gw * gh);
  const R = 3.2;
  for (let i = 0; i < N; i++) {
    const gx = (pos[i * 2] / 1600) * (gw - 1);
    const gy = (pos[i * 2 + 1] / 680) * (gh - 1);
    const c0 = Math.max(0, Math.floor(gx - R)), c1 = Math.min(gw - 1, Math.ceil(gx + R));
    const r0 = Math.max(0, Math.floor(gy - R)), r1 = Math.min(gh - 1, Math.ceil(gy + R));
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const ddx = c - gx, ddy = r - gy;
        const d2 = ddx * ddx + ddy * ddy;
        if (d2 > R * R) continue;
        grid[r * gw + c] += Math.exp(-d2 / (R * R * 0.26));
      }
    }
  }
  let mx = 0;
  for (let i = 0; i < grid.length; i++) if (grid[i] > mx) mx = grid[i];
  if (mx > 0) for (let i = 0; i < grid.length; i++) grid[i] /= mx;
  return { grid: grid, gw: gw, gh: gh };
}

/* ---------- 三维谱分解：取前 3 个主成分（带 deflation） ---------- */
function spectral3(S, N) {
  const K = centerKernel(S, N);
  const e1 = powerIter(K, N, 170, 987654321);
  const l1 = e1.lambda;
  const K2 = Float32Array.from(K);
  for (let i = 0; i < N; i++) {
    const vi = e1.v[i] * l1;
    if (!vi) continue;
    for (let j = 0; j < N; j++) K2[i * N + j] -= vi * e1.v[j];
  }
  const e2 = powerIter(K2, N, 170, 24681357);
  const l2 = e2.lambda;
  const K3 = Float32Array.from(K2);
  for (let i = 0; i < N; i++) {
    const vi = e2.v[i] * l2;
    if (!vi) continue;
    for (let j = 0; j < N; j++) K3[i * N + j] -= vi * e2.v[j];
  }
  const e3 = powerIter(K3, N, 170, 13572468);
  const l3 = e3.lambda;
  const x = new Float64Array(N), y = new Float64Array(N), z = new Float64Array(N);
  const sx = Math.sqrt(Math.max(l1, 1e-9));
  const sy = Math.sqrt(Math.max(l2, 1e-9));
  const sz = Math.sqrt(Math.max(l3, 1e-9));
  for (let i = 0; i < N; i++) {
    x[i] = e1.v[i] * sx;
    y[i] = e2.v[i] * sy;
    z[i] = e3.v[i] * sz;
  }
  return { x: x, y: y, z: z };
}

/* ---------- 三维力导向：真盒子里的斥力/引力 ---------- */
const BOX3 = { w: 6200, h: 3400, d: 2000 };

function forceLayout3(sp, N, links, opts) {
  const o = opts || {};
  const BW = BOX3.w, BH = BOX3.h, BD = BOX3.d;
  const iterations = o.iterations || 250;
  const k = Math.cbrt((BW * BH * BD) / Math.max(N, 1)) * (o.spread || 0.86);

  const xs = sp.x, ys = sp.y, zs = sp.z;
  let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity, c0 = Infinity, c1 = -Infinity;
  for (let i = 0; i < N; i++) {
    if (xs[i] < a0) a0 = xs[i]; if (xs[i] > a1) a1 = xs[i];
    if (ys[i] < b0) b0 = ys[i]; if (ys[i] > b1) b1 = ys[i];
    if (zs[i] < c0) c0 = zs[i]; if (zs[i] > c1) c1 = zs[i];
  }
  const ra = (a1 - a0) || 1, rb = (b1 - b0) || 1, rc = (c1 - c0) || 1;
  const px = new Float64Array(N), py = new Float64Array(N), pz = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    px[i] = 40 + ((xs[i] - a0) / ra) * (BW - 80) + (Math.random() - 0.5) * 22;
    py[i] = 40 + ((ys[i] - b0) / rb) * (BH - 80) + (Math.random() - 0.5) * 22;
    pz[i] = 40 + ((zs[i] - c0) / rc) * (BD - 80) + (Math.random() - 0.5) * 22;
  }

  const cell = k * 2.35;
  const cols = Math.ceil(BW / cell) + 2;
  const rows = Math.ceil(BH / cell) + 2;
  const lays = Math.ceil(BD / cell) + 2;
  let temp = 120;
  const dx = new Float64Array(N), dy = new Float64Array(N), dz = new Float64Array(N);

  for (let it = 0; it < iterations; it++) {
    dx.fill(0); dy.fill(0); dz.fill(0);

    const buckets = new Array(cols * rows * lays);
    for (let i = 0; i < N; i++) {
      const cx = Math.min(cols - 1, Math.max(0, (px[i] / cell) | 0));
      const cy = Math.min(rows - 1, Math.max(0, (py[i] / cell) | 0));
      const cz = Math.min(lays - 1, Math.max(0, (pz[i] / cell) | 0));
      const bi = (cz * rows + cy) * cols + cx;
      if (!buckets[bi]) buckets[bi] = [];
      buckets[bi].push(i);
    }
    for (let i = 0; i < N; i++) {
      const cx = Math.min(cols - 1, Math.max(0, (px[i] / cell) | 0));
      const cy = Math.min(rows - 1, Math.max(0, (py[i] / cell) | 0));
      const cz = Math.min(lays - 1, Math.max(0, (pz[i] / cell) | 0));
      for (let oz = -1; oz <= 1; oz++) {
        const rz = cz + oz;
        if (rz < 0 || rz >= lays) continue;
        for (let oy = -1; oy <= 1; oy++) {
          const ry = cy + oy;
          if (ry < 0 || ry >= rows) continue;
          for (let ox = -1; ox <= 1; ox++) {
            const rx = cx + ox;
            if (rx < 0 || rx >= cols) continue;
            const b = buckets[(rz * rows + ry) * cols + rx];
            if (!b) continue;
            for (let bi = 0; bi < b.length; bi++) {
              const j = b[bi];
              if (j === i) continue;
              let vx = px[i] - px[j], vy = py[i] - py[j], vz = pz[i] - pz[j];
              let d2 = vx * vx + vy * vy + vz * vz;
              if (d2 < 1e-4) { vx = (Math.random() - 0.5) * 2; vy = (Math.random() - 0.5) * 2; vz = (Math.random() - 0.5) * 2; d2 = 4; }
              const d = Math.sqrt(d2);
              const f = (k * k) / d;
              dx[i] += (vx / d) * f;
              dy[i] += (vy / d) * f;
              dz[i] += (vz / d) * f;
            }
          }
        }
      }
    }

    for (let li = 0; li < links.length; li++) {
      const a = links[li].a, b = links[li].b, s = links[li].s;
      let vx = px[b] - px[a], vy = py[b] - py[a], vz = pz[b] - pz[a];
      const d = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1;
      const f = (d * d) / k * (0.26 + s * 1.6);
      vx /= d; vy /= d; vz /= d;
      dx[a] += vx * f; dy[a] += vy * f; dz[a] += vz * f;
      dx[b] -= vx * f; dy[b] -= vy * f; dz[b] -= vz * f;
    }

    /* 星团内聚：同团成员被拉向该团当前质心。
       没有这一项时，靠 top-9 相似边撑不住，一个星团的成员会被斥力甩到散布 300px，
       而邻团质心只隔 100px —— 结果球盖住别人的星，看上去"碧蓝之海和死亡笔记挤在一起"。 */
    if (o.cl) {
      const acc = new Map();
      for (let i = 0; i < N; i++) {
        const c = o.cl[i];
        if (c === null || c === undefined) continue;
        let a = acc.get(c);
        if (!a) { a = [0, 0, 0, 0]; acc.set(c, a); }
        a[0] += px[i]; a[1] += py[i]; a[2] += pz[i]; a[3] += 1;
      }
      const COH = o.cohesion === undefined ? 0.055 : o.cohesion;
      for (let i = 0; i < N; i++) {
        const c = o.cl[i];
        if (c === null || c === undefined) continue;
        const a = acc.get(c);
        if (!a || a[3] < 3) continue;
        dx[i] += (a[0] / a[3] - px[i]) * COH;
        dy[i] += (a[1] / a[3] - py[i]) * COH;
        dz[i] += (a[2] / a[3] - pz[i]) * COH;
      }
    }

    for (let i = 0; i < N; i++) {
      dx[i] += (BW / 2 - px[i]) * 0.010;
      dy[i] += (BH / 2 - py[i]) * 0.010;
      dz[i] += (BD / 2 - pz[i]) * 0.010;
      const dl = Math.sqrt(dx[i] * dx[i] + dy[i] * dy[i] + dz[i] * dz[i]) || 1;
      const step = Math.min(dl, temp);
      px[i] += (dx[i] / dl) * step;
      py[i] += (dy[i] / dl) * step;
      pz[i] += (dz[i] / dl) * step;
      px[i] = Math.max(12, Math.min(BW - 12, px[i]));
      py[i] = Math.max(12, Math.min(BH - 12, py[i]));
      pz[i] = Math.max(12, Math.min(BD - 12, pz[i]));
    }
    temp *= 0.9878;
  }

  const pos3 = new Float64Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos3[i * 3] = px[i];
    pos3[i * 3 + 1] = py[i];
    pos3[i * 3 + 2] = pz[i];
  }
  return pos3;
}

/* ---------- 三维密度场：星空里有厚度的星云 ---------- */
function density3(pos3, N, gw, gh, gd) {
  gw = gw || 88; gh = gh || 50; gd = gd || 64;
  const grid = new Float32Array(gw * gh * gd);
  const R = 2.7;
  for (let i = 0; i < N; i++) {
    const gx = (pos3[i * 3] / BOX3.w) * (gw - 1);
    const gy = (pos3[i * 3 + 1] / BOX3.h) * (gh - 1);
    const gz = (pos3[i * 3 + 2] / BOX3.d) * (gd - 1);
    const x0 = Math.max(0, Math.floor(gx - R)), x1 = Math.min(gw - 1, Math.ceil(gx + R));
    const y0 = Math.max(0, Math.floor(gy - R)), y1 = Math.min(gh - 1, Math.ceil(gy + R));
    const z0 = Math.max(0, Math.floor(gz - R)), z1 = Math.min(gd - 1, Math.ceil(gz + R));
    for (let z = z0; z <= z1; z++) {
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const ddx = x - gx, ddy = y - gy, ddz = z - gz;
          const d2 = ddx * ddx + ddy * ddy + ddz * ddz;
          if (d2 > R * R) continue;
          grid[(z * gh + y) * gw + x] += Math.exp(-d2 / (R * R * 0.42));
        }
      }
    }
  }
  let mx = 0;
  for (let i = 0; i < grid.length; i++) if (grid[i] > mx) mx = grid[i];
  if (mx > 0) for (let i = 0; i < grid.length; i++) grid[i] /= mx;
  return { grid: grid, gw: gw, gh: gh, gd: gd };
}

/* ---------- 同系列归一：把「XX（漫画）」「XX 剧场版」这类归成一个基名 ---------- */
function baseTitle(t) {
  return String(t)
    .replace(/[（(][^（()）]*[)）]/g, "")
    .replace(/\s*(剧场版|OVA|新作|第二季|第三季|最终季|漫画全|漫画短篇|漫画|动画|真人版|电影版)\s*$/g, "")
    .replace(/\s+/g, "")
    .trim();
}

/* ---------- 一个条目属于哪个星团（给力导向内聚用） ---------- */
function clusterOfItem(it) {
  if (typeof GALAXY_OF === "undefined" || !GALAXY_OF || !it) return null;
  const probe = function (k) {
    if (!k) return null;
    const h = GALAXY_OF.get(k);
    if (h) return h.c;
    if (typeof ALIAS2KEY !== "undefined" && ALIAS2KEY && ALIAS2KEY[k]) {
      const h2 = GALAXY_OF.get(ALIAS2KEY[k]);
      if (h2) return h2.c;
    }
    return null;
  };
  let r = probe(it.t);
  if (r) return r;
  const al = it.alias || [];
  for (let i = 0; i < al.length; i++) { r = probe(al[i]); if (r) return r; }
  return null;
}

/* ---------- 星团分层布局 ----------
   力导向只管"谁和谁像"，不管"团应该在哪"：9 个团互相穿插，质心最近只隔 150~200
   世界单位，而团内散布 700 —— 画出来的球必然盖住别人的星。
   而且屏幕尺度是世界尺度按取景压缩过的，靠"力平衡推到 MIN_SEP"不能保证屏幕上分开
   （实测世界 1050 的间隔在屏幕上只剩 57px）。
   所以这里直接做几何解算，而不是继续调力：
     ① 把 9 个团按规模降序排成 3×3 网格（大团占中央），质心直接落到格心；
     ② 每个团内成员压缩到 targetR（按 sqrt(规模)，130~320）内，保留原来的形状；
     ③ 迭代若干轮，压紧 + 轻微格间排斥，最后收回盒子。
   —— 屏幕上是"九个分得开的团"，而不是"一坨摊平的星"。 */
function separateClusters(pos3, N, cl, opts) {
  const o = opts || {};
  const BW = BOX3.w, BH = BOX3.h, BD = BOX3.d;
  const rounds = o.rounds || 60;

  const groups = new Map();
  for (let i = 0; i < N; i++) {
    const c = cl[i];
    if (c === null || c === undefined) continue;
    let a = groups.get(c);
    if (!a) { a = []; groups.set(c, a); }
    a.push(i);
  }
  const ids = [];
  groups.forEach(function (v, k) { ids.push(k); });
  const K = ids.length;
  if (K < 2) return pos3;

  /* 规模降序：大的团放网格中心 */
  ids.sort(function (a, b) { return groups.get(b).length - groups.get(a).length; });

  /* 每团目标半径 */
  const targetR = new Map();
  for (let t = 0; t < K; t++) {
    const n = groups.get(ids[t]).length;
    targetR.set(ids[t], Math.max(110, Math.min(255, 105 + Math.sqrt(n) * 16)));
  }

  /* 网格：按 sqrt(K) 排，列优先把大团放中间行 */
  const cols = Math.ceil(Math.sqrt(K));
  const rows = Math.ceil(K / cols);
  const cellW = (BW - 120) / cols;
  const cellH = (BH - 120) / rows;

  /* 生成"从中心向外"的格子顺序，让大团在中间 */
  const cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const cx = 60 + cellW * (c + 0.5);
    const cy = 60 + cellH * (r + 0.5);
    const midR = (rows - 1) / 2, midC = (cols - 1) / 2;
    cells.push({ x: cx, y: cy, dist: Math.hypot(r - midR, c - midC) });
  }
  cells.sort(function (a, b) { return a.dist - b.dist; });

  /* ① 成员压到质心周围（等比收缩，保留原形状 / 方向） */
  for (let t = 0; t < K; t++) {
    const c = ids[t], list = groups.get(c), R = targetR.get(c), tgt = cells[t];
    let mx = 0, my = 0, mz = 0;
    for (let k = 0; k < list.length; k++) {
      const i = list[k];
      mx += pos3[i * 3]; my += pos3[i * 3 + 1]; mz += pos3[i * 3 + 2];
    }
    mx /= list.length; my /= list.length; mz /= list.length;
    /* 原散布的 p90，用来算收缩系数 */
    const ds = [];
    for (let k = 0; k < list.length; k++) {
      const i = list[k];
      ds.push(Math.hypot(pos3[i * 3] - mx, pos3[i * 3 + 1] - my, pos3[i * 3 + 2] - mz));
    }
    ds.sort(function (a, b) { return a - b; });
    const p90 = ds[Math.floor(ds.length * 0.9)] || 1;
    const scale = Math.min(1, R / p90);
    const zMid = BD / 2;
    for (let k = 0; k < list.length; k++) {
      const i = list[k];
      pos3[i * 3] = tgt.x + (pos3[i * 3] - mx) * scale;
      pos3[i * 3 + 1] = tgt.y + (pos3[i * 3 + 1] - my) * scale;
      pos3[i * 3 + 2] = zMid + (pos3[i * 3 + 2] - mz) * scale;
    }
  }

  /* ② 迭代微调：格间轻微排斥 + 收回盒子 */
  const cen = new Map();
  function recompute() {
    for (let t = 0; t < K; t++) {
      const c = ids[t], list = groups.get(c);
      let mx = 0, my = 0, mz = 0;
      for (let k = 0; k < list.length; k++) {
        const i = list[k];
        mx += pos3[i * 3]; my += pos3[i * 3 + 1]; mz += pos3[i * 3 + 2];
      }
      cen.set(c, [mx / list.length, my / list.length, mz / list.length]);
    }
  }
  recompute();

  for (let r = 0; r < rounds; r++) {
    const cool = 1 - r / rounds * 0.7;
    for (let a = 0; a < K; a++) {
      for (let b = a + 1; b < K; b++) {
        const ca = cen.get(ids[a]), cb = cen.get(ids[b]);
        let vx = cb[0] - ca[0], vy = cb[1] - ca[1];
        let d = Math.sqrt(vx * vx + vy * vy);
        if (d < 1e-3) { vx = Math.random() - 0.5; vy = Math.random() - 0.5; d = 1; }
        const want = targetR.get(ids[a]) + targetR.get(ids[b]) + 250;
        if (d >= want) continue;
        const ux = vx / d, uy = vy / d;
        const push = (want - d) / d * 0.5 * 0.30 * cool;
        const la = groups.get(ids[a]).length, lb = groups.get(ids[b]).length;
        const wa = lb / (la + lb), wb = la / (la + lb);
        for (let k = 0; k < groups.get(ids[a]).length; k++) {
          const i = groups.get(ids[a])[k];
          pos3[i * 3] -= ux * push * wa; pos3[i * 3 + 1] -= uy * push * wa;
        }
        for (let k = 0; k < groups.get(ids[b]).length; k++) {
          const i = groups.get(ids[b])[k];
          pos3[i * 3] += ux * push * wb; pos3[i * 3 + 1] += uy * push * wb;
        }
        cen.set(ids[a], [ca[0] - ux * push * wa, ca[1] - uy * push * wa, ca[2]]);
        cen.set(ids[b], [cb[0] + ux * push * wb, cb[1] + uy * push * wb, cb[2]]);
      }
    }
    for (let t = 0; t < K; t++) {
      const list = groups.get(ids[t]);
      for (let k = 0; k < list.length; k++) {
        const i = list[k];
        pos3[i * 3] = Math.max(16, Math.min(BW - 16, pos3[i * 3]));
        pos3[i * 3 + 1] = Math.max(16, Math.min(BH - 16, pos3[i * 3 + 1]));
        pos3[i * 3 + 2] = Math.max(16, Math.min(BD - 16, pos3[i * 3 + 2]));
      }
    }
    recompute();
  }
  return pos3;
}

/* ---------- 主入口 ---------- */
const TAG_W = 0.60;   /* 标签占 60%，11 条客观属性占 40% */

function build(items) {
  const N = items.length;
  const recs = items.map(function (it) { return recOf(it.t); });
  const base = items.map(function (it) { return baseTitle(it.t); });
  const vv = buildVocab(recs);
  const V = encode(recs, vv.vocab);
  const SA = similarity(recs, V);

  /* 标签相似度（tags.js）；没有 tags.js 时退化为纯属性 */
  let ST = null, tv = null;
  if (HAS_TAGS) {
    tv = buildTagVocab(items);
    ST = tagSimilarity(tv, N);
  }

  const S = new Float32Array(N * N);
  const aw = SATAG_AXIS_W();
  for (let i = 0; i < N * N; i++) {
    S[i] = ST ? SA[i] * aw + ST[i] * TAG_W : SA[i];
  }

  const K = 9;
  const neighbors = new Array(N);
  const linkMap = new Map();
  for (let i = 0; i < N; i++) {
    const arr = [];
    const base_i = i * N;
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      // 同一部作品的动画版/漫画版不算"相似推荐"，直接排除
      if (base[i] === base[j] && base[i] !== "") continue;
      const s = S[base_i + j];
      if (s > 0.02) arr.push({ j: j, s: s });
    }
    arr.sort(function (a, b) { return b.s - a.s; });
    const top = arr.slice(0, K);
    neighbors[i] = top;
    for (let t = 0; t < top.length; t++) {
      const j = top[t].j, s = top[t].s;
      if (s < LINK_MIN) continue;
      const lo = Math.min(i, j), hi = Math.max(i, j);
      const key = lo * N + hi;
      const prev = linkMap.get(key);
      if (prev === undefined || prev < s) linkMap.set(key, s);
    }
  }
  const edges = [];
  linkMap.forEach(function (s, key) {
    edges.push({ a: Math.floor(key / N), b: key % N, s: s });
  });

  /* 位置只由「标签权重相似度」决定：
     ① spectral3 把相似度矩阵做前 3 主成分分解，距离即相似度距离；
     ② forceLayout3 用 top-9 相似边做斥力/引力收敛，让局部也更符合相似度。
     不再有「星团 / 星系」这层人为划分 —— 那是按 k-means 硬分组，
     同一部片被塞进哪个团全看播种，用户读起来只会觉得"乱分"。
     现在结构是自涌现的：像的自然聚在一起，不像的自然分开。 */
  const sp3 = spectral3(S, N);
  const pos3 = forceLayout3(sp3, N, edges, { spread: 1.0 });
  const dens3 = density3(pos3, N);
  const pos = new Float64Array(N * 2);
  for (let i = 0; i < N; i++) { pos[i * 2] = pos3[i * 3]; pos[i * 2 + 1] = pos3[i * 3 + 1]; }
  const dens = density(pos3, N);

  return {
    items: items,
    ids: items.map(function (it) { return it.id; }),
    N: N,
    pos: pos,
    pos3: pos3,
    dens3: dens3,
    box: BOX3,
    edges: edges,
    neighbors: neighbors,
    dens: dens,
    sim: S,
    simAxis: SA,
    simTag: ST,
    tagVocab: tv,
    recs: recs,
    tags: HAS_TAGS
  };
}

function SATAG_AXIS_W() { return 1 - TAG_W; }
const LINK_MIN = 0.26;

/* ---------- 取值显示名（vz 的 real 与 src 的 real 撞键，单独兜住） ---------- */
function valName(axisKey, value) {
  if (value === undefined || value === null || value === "") return "—";
  if (value === "-") return "未标注";
  let key = value;
  if (axisKey === "vz" && value === "real") key = "real2";
  if (VAL_NAME[key]) return VAL_NAME[key];
  return value;
}

function axisName(axisKey) {
  const ax = AXES.find(function (a) { return a.k === axisKey; });
  return ax ? ax.n : axisKey;
}

/* ---------- 两部作品逐轴对比 ---------- */
function compare(t1, t2) {
  const r1 = recOf(t1), r2 = recOf(t2);
  if (!r1 || !r2) return [];
  const out = [];
  for (let i = 0; i < AXES.length; i++) {
    const ax = AXES[i];
    const a = r1[ax.i], b = r2[ax.i];
    out.push({
      axis: ax.k, name: ax.n, w: ax.w,
      a: a, b: b,
      aName: valName(ax.k, a),
      bName: valName(ax.k, b),
      same: a === b && a !== "-"
    });
  }
  return out;
}

global.Atoms2 = {
  build: build,
  recOf: recOf,
  AXES: AXES,
  BOX3: BOX3,
  spectral3: spectral3,
  forceLayout3: forceLayout3,
  density3: density3,
  TOTAL_W: TOTAL_W,
  TAG_W: TAG_W,
  tagStrengthOf: tagStrengthOf,
  clusterOfItem: clusterOfItem,          /* 已停用：不再按星团分组 */
  separateClusters: separateClusters,    /* 已停用：不再做星团网格分离 */
  TAGW_POW: TAGW_POW,
  HAS_TAGS: HAS_TAGS,
  tagsForItem: tagsForItem,
  valName: valName,
  axisName: axisName,
  compare: compare
};
})(window);
