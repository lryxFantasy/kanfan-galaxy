/* ============================================================
   universe2.js — 深空星系图 v3（真三维）
   ------------------------------------------------------------
   v3 相对 v2 的根本改变（m02665「拖动应该是三维的」）：
     · 布局是 3D 的：谱分解取 3 个主成分 + 三维力导向（Atoms2.forceLayout3）
     · 相机是真的：拖动旋转视角（yaw/pitch），不是平移一张平面图
     · 透视投影：近大远小，远处暗、近处亮，有真实纵深
     · 星云是有厚度的：3D 密度场沿视线切片，多层叠加
     · 甩动带惯性旋转；滚轮是推拉相机（dolly），不是缩放贴图
   
   对外： Universe3.show(list) / pause() / invalidate() / focus(title) / view
   ============================================================ */
(function (global) {
"use strict";

/* ---------------- 状态 ---------------- */
let canvas = null, ctx = null, DPR = 1, W = 0, H = 0;
const BUILD = "20261126m";   /* 画在左下角，截图可用来确认跑的是哪一版 */
let built = null;
let layoutKey = "";
let activeIds = null;
let userOv = null;
let timer = 0, running = false, lastDraw = 0;

/* 相机：绕世界原点的球坐标 + 有限的观察距离 */
const cam = {
  yaw: 0.62,        /* 水平旋转 */
  pitch: -0.22,     /* 俯仰 */
  dist: 3600,       /* 到原点的距离 */
  fov: 1250,        /* 焦距（越大越广角） */
  px: 0, py: 0      /* 屏幕空间微调（Shift 拖动） */
};
const camTarget = { yaw: 0.62, pitch: -0.22, dist: 3600, px: 0, py: 0 };

const hover = { i: -1, mx: 0, my: 0, t: 0 };
let SXY = null;      /* 屏幕坐标 */
let SZ = null;       /* 相机空间深度（负 = 在相机前） */
let SS = null;       /* 每点透视缩放 */
let WPH = null;      /* 有机漂浮相位 */
let flowPhase = 0;
let spinVel = { yaw: 0, pitch: 0 };
let panVel = { x: 0, y: 0 };
let autoSpin = true;  /* 空闲时极缓自转，让"宇宙"活着 */
let lastInteract = 0;
let lastTouchAt = 0;   /* 最近一次触屏事件时刻：用来屏蔽触屏合成的 wheel */
let dim2 = false;     /* 二维模式：锁死 pitch/yaw，只留平移与缩放 */
let BODY_BOXES = [];  /* 星团/星系名字占用的屏幕矩形，供作品名避让 */

/* 触屏设备：命中半径要放大、相机要能推得更近（手机屏幕小，1500 的下限太远） */
const TOUCHY = !!(global.matchMedia && global.matchMedia("(pointer:coarse)").matches);
const HIT_PAD = TOUCHY ? 1.8 : 1;
function distRange() {
  if (dim2) return { min: TOUCHY ? 160 : 700, max: 9000 };
  return { min: TOUCHY ? 380 : 1500, max: 16000 };
}

/* ---------------- 一层平面：不再有星团 / 星系 ----------------
   以前是 银河系 → 星团 → 星系 → 恒星 四层，星团是 k-means 硬分组的产物：
   同一部片被塞进哪个团全看播种，用户看着只会觉得"乱分"。
   现在只有一层 —— 每颗星就是一部作品，位置**完全由标签强度相似度决定**：
   像的靠在一起，不像的自然散开，没有人为划的圈。
   level 保留只是为了兼容老接口，永远返回 "galaxy"。 */
let level = "galaxy";
const FLAT = true;      /* 无层级：永远是同一张图 */
let focusC = null;      /* 当前星团 id */
let focusS = null;      /* 当前星系 id */
let scene3 = [];        /* 当前要画的天体 [{x,y,z,kind,id,name,en,desc,count,tags}] */
let sceneKey = "";
/* 曝光护栏：加色合成（lighter）在不同机器/显卡上表现不一致 ——
   同样的代码在探针里 white 0.1%，在用户 Edge 上却整片过曝。
   所以不再赌某个系数是对的，而是每 20 帧采样一次画布，
   白像素比例超阈值就把总曝光压下去，太暗就慢慢回升。 */
let EXP = 1;
let expFrames = 0;
let expSample = null;
const EXP_MIN = 0.10;
function exposureGovern(force) {
  global.__egN = (global.__egN || 0) + 1;
  expFrames++;
  /* 场景刚换（进星团/退回/切二维）的前 12 帧强制采样：
     新场景第一帧就可能烧白，不能等 20 帧 */
  if (!force && expFrames > 12 && expFrames % 8 !== 0) return;
  try {
    if (!expSample) {
      expSample = document.createElement("canvas");
      expSample.width = 64;
      expSample.height = 40;
    }
    const sc = expSample.getContext("2d", { willReadFrequently: true });
    sc.clearRect(0, 0, 64, 40);
    sc.drawImage(canvas, 0, 0, 64, 40);
    const d = sc.getImageData(0, 0, 64, 40).data;
    let hot = 0, tot = 0, sum = 0;
    for (let i = 0; i < d.length; i += 4) {
      const l = (d[i] + d[i + 1] + d[i + 2]) / 3;
      tot++; sum += l;
      if (d[i] > 236 && d[i + 1] > 236 && d[i + 2] > 236) hot++;
    }
    const hotR = tot ? hot / tot : 0;
    const mean = tot ? sum / tot : 0;
    if (hotR > 0.020 || mean > 92) {
      EXP = Math.max(EXP_MIN, EXP * 0.55);
    } else if (hotR > 0.006 || mean > 74) {
      EXP = Math.max(EXP_MIN, EXP * 0.80);
    } else if (hotR < 0.002 && mean < 62) {
      EXP = Math.min(1, EXP * 1.02);
    }
  } catch (e) { /* 采样失败就保持现状 */ }
}
/* 末帧兜底：不管上面哪个环节算错（半径失控 / 显卡合成差异 / 色彩配置 / 旧缓存），
   画完最后一层再看一眼成品。白像素太多就直接盖一层黑纱把它压回来。
   这是最后一道保险，宁可整体略暗，也不能让用户看到一片白。 */
let veilFrames = 0;
/* 记住上次量到的白像素比例：采样是隔帧做的，但压暗必须每帧都做，
   否则会出现「白一帧、暗一帧」的闪烁。veilA 只缓慢回落，不瞬间归零。 */
let veilA = 0;
/* 安全模式：如果连续多帧都被压暗（说明这台机器上 lighter 合成就是会烧白），
   就永久关闭所有叠加发光，只留实心天体与细描边 —— 不好看但绝对不白。
   用户也可以用 ?safe=1 直接进这个模式。 */
let safeMode = false;
let veilHits = 0;
try {
  if (global.location && /[?&]safe=1/.test(global.location.search)) safeMode = true;
} catch (e) { /* 无 location 就算了 */ }
/* createRadialGradient 对 NaN / 负半径会直接抛 IndexSizeError，
   一旦在 draw() 中途抛，画面就永久定格在半成品上（历史 bug）。
   所有发光都用这个包一层，坏值直接退化成 1px，绝不抛。 */
function safeGrad(x, y, r0, r1) {
  let a0 = r0, a1 = r1;
  if (!isFinite(a0) || a0 < 0) a0 = 0;
  if (!isFinite(a1) || a1 <= 0) a1 = 1;
  try {
    return ctx.createRadialGradient(x, y, a0, x, y, a1);
  } catch (e) {
    return ctx.createRadialGradient(x, y, 0, x, y, 1);
  }
}

function finalVeil() {
  global.__fvN = (global.__fvN || 0) + 1;
  veilFrames++;
  if (veilFrames % 2 !== 0) { applyVeil(); return; }
  try {
    if (!expSample) {
      expSample = document.createElement("canvas");
      expSample.width = 64; expSample.height = 40;
    }
    const sc = expSample.getContext("2d", { willReadFrequently: true });
    sc.clearRect(0, 0, 64, 40);
    sc.drawImage(canvas, 0, 0, 64, 40);
    const d = sc.getImageData(0, 0, 64, 40).data;
    let hot = 0, tot = 0, sum = 0;
    for (let i = 0; i < d.length; i += 4) {
      tot++; sum += (d[i] + d[i + 1] + d[i + 2]) / 3;
      if (d[i] > 232 && d[i + 1] > 232 && d[i + 2] > 232) hot++;
    }
    const hotR = tot ? hot / tot : 0;
    const mean = tot ? sum / tot : 0;
    let av = 0;
    if (hotR > 0.0015 || mean > 80) {
      av = Math.min(0.88, hotR * 8 + Math.max(0, mean - 80) / 240);
    }
    global.__samp = { hotR: +hotR.toFixed(4), mean: +mean.toFixed(1), av: +av.toFixed(3) };
    /* 立刻追上，回落只给 12% 的余量，避免抖动 */
    veilA = av > veilA ? av : veilA * 0.88 + av * 0.12;
    if (veilA < 0.008) veilA = 0;
  } catch (e) { global.__sampErr = String(e).slice(0, 200); }
  applyVeil();
}
function applyVeil() {
  if (veilA <= 0.008) return;
  ctx.save();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(2,3,10," + veilA.toFixed(3) + ")";
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  EXP = Math.max(EXP_MIN, EXP * 0.94);
  if (veilA > 0.22) {
    veilHits++;
    if (veilHits > 8 && !safeMode) { safeMode = true; }
  } else if (veilA < 0.06) {
    veilHits = 0;
  }
  global.__veilDbg = { a: +veilA.toFixed(3), n: veilFrames, exp: +EXP.toFixed(3), safe: safeMode };
}

let MB_SET = null;      /* 当前层级聚焦的恒星下标集合 */
let bodyHit = -1;       /* 鼠标下的天体 */
let BODY_R = new Map();  /* 天体半径缓存（按成员屏幕散布算） */


let starCache = null, starKey = "";
let litSet = null;
let RECS = null;

/* ---------------- 调色板 ---------------- */
const NEB = [
  [0.00, 6, 10, 38],
  [0.13, 22, 42, 118],
  [0.29, 38, 94, 180],
  [0.45, 88, 58, 192],
  [0.61, 174, 44, 170],
  [0.78, 238, 84, 140],
  [0.90, 255, 168, 118],
  [1.00, 255, 240, 216]
];

function nebColor(v) {
  v = v < 0 ? 0 : v > 1 ? 1 : v;
  for (let i = 1; i < NEB.length; i++) {
    if (v <= NEB[i][0]) {
      const a = NEB[i - 1], b = NEB[i];
      const t = (v - a[0]) / (b[0] - a[0] || 1);
      return [
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
        a[3] + (b[3] - a[3]) * t
      ];
    }
  }
  const l = NEB[NEB.length - 1];
  return [l[1], l[2], l[3]];
}

function scoreColor(s) {
  if (s === null || s === undefined) return [92, 104, 168];
  if (s >= 5) return [255, 214, 130];
  if (s >= 4.5) return [246, 130, 200];
  if (s >= 4) return [110, 214, 244];
  if (s >= 3.5) return [150, 160, 200];
  if (s > 0) return [128, 134, 168];
  return [244, 92, 92];
}

function rgba(c, a) {
  return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a + ")";
}

/* 自动取景：用真实点云（不是盒子角）算出让星群尽量铺满画布的相机距离 */
function fitDist() {
  if (!built || !built.pos3 || !built.N) return cam.dist;
  const p3 = built.pos3, N = built.N;
  const cx = BOX.w / 2, cy = BOX.h / 2, cz = BOX.d / 2;
  const AXX = aspectX();
  const limX = Math.max(140, W * 0.48);
  const limY = Math.max(140, H * 0.46);
  if (dim2) {
    /* 二维：正交投影下唯一可调的就是 dist（放大率）；用包围盒极值直接解出来 */
    const cy_ = 1, sy_ = 0, cp_ = 1, sp_ = 0;
    let mx = 0, my = 0;
    for (let i = 0; i < N; i++) {
      const x = p3[i * 3] - cx, y = p3[i * 3 + 1] - cy, z = p3[i * 3 + 2] - cz;
      const x1 = x * cy_ + z * sy_;
      const z1 = -x * sy_ + z * cy_;
      const y1 = y * cp_ - z1 * sp_;
      if (Math.abs(x1) > mx) mx = Math.abs(x1);
      if (Math.abs(y1) > my) my = Math.abs(y1);
    }
    const need = Math.max(mx * AXX / limX, my / limY);
    if (!isFinite(need) || need <= 0) return cam.dist;
    return Math.max(600, Math.min(9000, cam.fov / need));
  }
  let dist = cam.dist || 3600;
  for (let it = 0; it < 7; it++) {
    const cy_ = Math.cos(cam.yaw), sy_ = Math.sin(cam.yaw);
    const cp_ = Math.cos(cam.pitch), sp_ = Math.sin(cam.pitch);
    let mx = 0, my = 0;
    for (let i = 0; i < N; i++) {
      const x = p3[i * 3] - cx, y = p3[i * 3 + 1] - cy, z = p3[i * 3 + 2] - cz;
      const x1 = x * cy_ + z * sy_;
      const z1 = -x * sy_ + z * cy_;
      const y1 = y * cp_ - z1 * sp_;
      const z2 = y * sp_ + z1 * cp_;
      const zc = z2 + dist;
      if (zc <= 240) { mx = 1e9; my = 1e9; break; }
      const invZ = cam.fov / zc;
      const ax = Math.abs(x1 * invZ) * AXX, ay = Math.abs(y1 * invZ);
      if (ax > mx) mx = ax;
      if (ay > my) my = ay;
    }
    const need = Math.max(mx / limX, my / limY);
    if (!isFinite(need) || need <= 0) break;
    dist = Math.max(1200, Math.min(16000, dist * need));
    if (Math.abs(need - 1) < 0.03) break;
  }
  return dist;
}

/* 复位到"刚好装下全部"的标准视角 */
function resetView() {
  cam.yaw = dim2 ? 0 : 0.62;
  cam.pitch = dim2 ? 0 : -0.22;
  cam.px = 0; cam.py = 0;
  camTarget.yaw = cam.yaw; camTarget.pitch = cam.pitch;
  camTarget.px = 0; camTarget.py = 0;
  const d = fitDist();
  cam.dist = d; camTarget.dist = d;
  spinVel.yaw = 0; spinVel.pitch = 0;
  SXY = null;
  if (canvas) { project(); }
}

/* ---------------- 画布 ---------------- */
function resize() {
  if (!canvas) return;
  const r = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.round(r.width));
  const h = Math.max(320, Math.round(r.height));
  DPR = Math.min(2, global.devicePixelRatio || 1);
  W = w; H = h;
  canvas.width = Math.round(w * DPR);
  canvas.height = Math.round(h * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  buildStars();
  buildNebula();
  SXY = null;
  /* 画布尺寸变了：天体半径是按成员屏幕散布算的，缓存必须清掉，
     否则从大窗口缩到小窗口后球还是旧的大半径，九个球叠成一片白 */
  BODY_R.clear();
  if (built) {
    /* 画布尺寸变了，重新取景，保证世界盒始终铺满 */
    const d = fitDist();
    cam.dist = camTarget.dist = d;
    project();
  }
}

function buildStars() {
  const key = W + "x" + H;
  if (key === starKey && starCache) return;
  starKey = key;
  const n = Math.round((W * H) / 4600);
  const arr = new Float32Array(n * 5);
  for (let i = 0; i < n; i++) {
    arr[i * 5] = Math.random() * W;
    arr[i * 5 + 1] = Math.random() * H;
    arr[i * 5 + 2] = Math.random() * 1.5 + 0.22;
    arr[i * 5 + 3] = 0.22 + Math.random() * 0.78;
    arr[i * 5 + 4] = Math.random() * Math.PI * 2;
  }
  starCache = { arr: arr, n: n };
}

/* ---------------- 噪声 ---------------- */
const NZ = 128;
let NOISE = null;
function noiseInit() {
  if (NOISE) return;
  NOISE = new Float32Array(NZ * NZ);
  let seed = 1337;
  for (let i = 0; i < NZ * NZ; i++) {
    seed = (seed * 1664525 + 1013904223) | 0;
    NOISE[i] = ((seed >>> 8) & 0xffff) / 65535;
  }
}
function nse(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const X0 = ((xi % NZ) + NZ) % NZ, Y0 = ((yi % NZ) + NZ) % NZ;
  const X1 = (X0 + 1) % NZ, Y1 = (Y0 + 1) % NZ;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = NOISE[Y0 * NZ + X0], b = NOISE[Y0 * NZ + X1];
  const c = NOISE[Y1 * NZ + X0], d = NOISE[Y1 * NZ + X1];
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}
function fbm(x, y) {
  return 0.55 * nse(x, y) + 0.30 * nse(x * 2.1 + 3.7, y * 2.1 + 1.9) + 0.15 * nse(x * 4.3 + 9.1, y * 4.3 + 5.3);
}

/* ============================================================
   三维星云：把 3D 密度场沿视线切成若干层，每层生成一张贴图，
   绘制时按各层的相机深度做透视缩放 —— 于是星云有真实厚度。
   ============================================================ */
let NEB_LAYERS = [];   /* [{canvas, depth, alpha, gw, gh, zmin, zmax}] */
let nebKey = "";

/* 采样：三维密度场沿任意轴的切片（投影到相机空间后按 z 分层） */
function makeLayer(gw, gh, gd, grid, zFrom, zTo, opt) {
  const UP = 3;
  const cw = gw * UP, ch = gh * UP;
  const c = document.createElement("canvas");
  c.width = cw; c.height = ch;
  const gctx = c.getContext("2d");
  const img = gctx.createImageData(cw, ch);
  const d = img.data;

  /* 把一个 z 区间压成一平面：按 z 递减取最大密度，模拟"看穿" */
  const zd0 = Math.max(0, Math.floor(zFrom * (gd - 1)));
  const zd1 = Math.min(gd - 1, Math.ceil(zTo * (gd - 1)));
  const span = Math.max(1, zd1 - zd0 + 1);

  for (let y = 0; y < ch; y++) {
    const gy = (y / (ch - 1)) * (gh - 1);
    for (let x = 0; x < cw; x++) {
      const gx = (x / (cw - 1)) * (gw - 1);
      /* 沿 z 积分（软最大，避免只取一点造成噪点） */
      let acc = 0;
      for (let z = zd0; z <= zd1; z++) {
        const xi = Math.round(gx), yi = Math.round(gy);
        if (xi < 0 || xi >= gw || yi < 0 || yi >= gh) continue;
        const v = grid[(z * gh + yi) * gw + xi];
        acc += v;
      }
      let dens = acc / span;
      /* 噪声调制：纤维脊 + 尘埃暗带 */
      const u = x / (cw - 1), v2 = y / (ch - 1);
      if (opt.ridge) {
        const r1 = 1 - Math.abs(2 * fbm(u * 3.4 + 61.1, v2 * 2.1 + 44.9) - 1);
        const r2 = 1 - Math.abs(2 * fbm(u * 7.9 + 5.5, v2 * 4.9 + 88.2) - 1);
        const rg = Math.pow(r1, 3.2) * 0.72 + Math.pow(r2, 5.5) * 0.42;
        dens = dens * (1 - opt.ridge) + dens * rg * opt.ridge * 2.6;
      }
      if (opt.dust) {
        const dl = fbm(u * (opt.dustF || 2.2) + 31.7, v2 * (opt.dustF || 2.2) + 17.3);
        const cut = 1 - Math.min(1, Math.max(0, (dl - opt.dustLo) / (opt.dustHi - opt.dustLo)));
        dens *= 1 - opt.dust * cut * cut;
      }
      const hv = (nse(u * 1.65 + 13.2, v2 * 1.65 + 7.7) - 0.5) * (opt.hueVar || 0.3);
      const edge = Math.min(1, Math.min(u, 1 - u) / 0.05) * Math.min(1, Math.min(v2, 1 - v2) / 0.08);
      dens *= 0.28 + 0.72 * edge;
      const k = Math.pow(dens > 1 ? 1 : dens, opt.ga || 1.3);
      const col = nebColor(Math.min(1, Math.max(0, Math.pow(dens, opt.gamma || 0.5) * (opt.chroma || 1) + hv)));
      const i = (y * cw + x) * 4;
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2];
      d[i + 3] = Math.min(255, k * 255);
    }
  }
  gctx.putImageData(img, 0, 0);
  return c;
}

function buildNebula() {
  if (!built || !built.dens3) return;
  const key = built.N + "|" + W + "x" + H;
  if (key === nebKey && NEB_LAYERS.length) return;
  nebKey = key;
  noiseInit();
  const d3 = built.dens3;
  NEB_LAYERS = [];

  /* 6 层：从最远到最近，远的暗而散、近的亮而实 */
  const LAYERS = [
    { z0: 0.00, z1: 0.22, a: 0.34, ga: 1.5, gamma: 0.32, chroma: 0.72, ridge: 0.26, dust: 0.42, hueVar: 0.34 },
    { z0: 0.16, z1: 0.40, a: 0.44, ga: 1.7, gamma: 0.38, chroma: 0.92, ridge: 0.40, dust: 0.56, hueVar: 0.34 },
    { z0: 0.34, z1: 0.58, a: 0.58, ga: 1.9, gamma: 0.44, chroma: 1.14, ridge: 0.54, dust: 0.70, hueVar: 0.36 },
    { z0: 0.52, z1: 0.74, a: 0.72, ga: 2.1, gamma: 0.50, chroma: 1.28, ridge: 0.66, dust: 0.80, hueVar: 0.34 },
    { z0: 0.68, z1: 0.88, a: 0.84, ga: 2.3, gamma: 0.54, chroma: 1.32, ridge: 0.74, dust: 0.86, hueVar: 0.24 },
    { z0: 0.84, z1: 1.00, a: 0.92, ga: 2.6, gamma: 0.58, chroma: 1.30, ridge: 0.78, dust: 0.88, hueVar: 0.18 }
  ];
  for (let i = 0; i < LAYERS.length; i++) {
    const L = LAYERS[i];
    const cv = makeLayer(d3.gw, d3.gh, d3.gd, d3.grid, L.z0, L.z1, L);
    NEB_LAYERS.push({
      canvas: cv, alpha: L.a,
      zc: (L.z0 + L.z1) / 2,     /* 该层在归一化深度轴上的位置 0~1 */
      zspan: (L.z1 - L.z0)
    });
  }
}

/* ============================================================
   相机投影：世界 → 相机空间（旋转）→ 屏幕（透视）
   ============================================================ */
const BOX = (typeof Atoms2 !== "undefined" && Atoms2.BOX3)
  ? Atoms2.BOX3
  : { w: 1900, h: 1080, d: 1380 };

/* 画布很宽时，把投影横向拉开，让星群铺满而不是挤在中间一小团。
   只拉伸屏幕 X，深度 Z 与圆形节点都不受影响。 */
function aspectX() {
  const ar = W / Math.max(1, H);
  const a = Math.pow(Math.max(1, ar) / 1.55, 1.75);
  return Math.max(1, Math.min(2.6, a));
}

function project() {
  if (!built) return;
  const N = built.N;
  const p3 = built.pos3;
  if (!SXY || SXY.length !== N * 2) { SXY = new Float32Array(N * 2); BODY_R.clear(); }
  if (!SZ || SZ.length !== N) SZ = new Float32Array(N);
  if (!SS || SS.length !== N) SS = new Float32Array(N);
  if (!WPH || WPH.length !== N) {
    WPH = new Float32Array(N);
    for (let k = 0; k < N; k++) WPH[k] = Math.random() * 6.2832;
  }

  /* 让世界坐标以盒中心为原点 */
  const cx = BOX.w / 2, cy = BOX.h / 2, cz = BOX.d / 2;

  /* 二维模式：把相机摆正（yaw=pitch=0），并用正交缩放代替透视 —— 得到一张纯平面星图 */
  const cy_ = dim2 ? 1 : Math.cos(cam.yaw);
  const sy_ = dim2 ? 0 : Math.sin(cam.yaw);
  const cp_ = dim2 ? 1 : Math.cos(cam.pitch);
  const sp_ = dim2 ? 0 : Math.sin(cam.pitch);
  const ortho = cam.fov / Math.max(600, cam.dist);
  const fogBase = cam.dist - BOX.d * 0.55;
  const t = flowPhase;
  const fov = cam.fov;
  const AXX = aspectX();

  for (let i = 0; i < N; i++) {
    const ph = WPH[i];
    /* 有机漂浮：三维各轴独立微小摆动（二维模式只留平面内的漂移） */
    let x = p3[i * 3] - cx + Math.sin(t * 0.00075 + ph) * 7.0;
    let y = p3[i * 3 + 1] - cy + Math.cos(t * 0.00091 + ph * 1.3) * 6.0;
    let z = p3[i * 3 + 2] - cz + (dim2 ? 0 : Math.sin(t * 0.00107 + ph * 0.7) * 7.0);

    /* yaw 绕 Y 轴 */
    let x1 = x * cy_ + z * sy_;
    let z1 = -x * sy_ + z * cy_;
    /* pitch 绕 X 轴 */
    let y1 = y * cp_ - z1 * sp_;
    let z2 = y * sp_ + z1 * cp_;

    /* 相机在 +z 方向 dist 处看向原点：相机空间深度 */
    const zc = z2 + cam.dist;
    const near = 140;
    const invZ = dim2 ? ortho : (zc > near ? fov / zc : 0);
    SS[i] = invZ;

    SXY[i * 2] = W / 2 + x1 * invZ * AXX + cam.px;
    SXY[i * 2 + 1] = H / 2 + y1 * invZ + cam.py;
    /* 二维模式关掉深度雾：所有点等亮 */
    SZ[i] = dim2 ? fogBase : zc;
  }
}

/* 把世界 z（0~1 归一）映射到屏幕上的透视缩放 */
function layerProject(zNorm) {
  if (dim2) return cam.fov / Math.max(600, cam.dist);   /* 二维：所有层同一缩放，星云贴平 */
  const zc = (zNorm - 0.5) * BOX.d + cam.dist;
  const invZ = zc > 140 ? cam.fov / zc : 0;
  return invZ;
}


/* ============================================================
   层级：单点投影 / 成员索引 / 天体（星团·星系）/ 取景 / 下钻
   ============================================================ */

/* 单点投影：与 project() 同一套相机，供天体定位用 */
function projXyz(x, y, z) {
  const hx = BOX.w / 2, hy = BOX.h / 2, hz = BOX.d / 2;
  const cy_ = dim2 ? 1 : Math.cos(cam.yaw);
  const sy_ = dim2 ? 0 : Math.sin(cam.yaw);
  const cp_ = dim2 ? 1 : Math.cos(cam.pitch);
  const sp_ = dim2 ? 0 : Math.sin(cam.pitch);
  const ortho = cam.fov / Math.max(600, cam.dist);
  const X = x - hx, Y = y - hy, Z = z - hz;
  const x1 = X * cy_ + Z * sy_, z1 = -X * sy_ + Z * cy_;
  const y1 = Y * cp_ - z1 * sp_, z2 = Y * sp_ + z1 * cp_;
  const zc = z2 + cam.dist;
  const invZ = dim2 ? ortho : (zc > 140 ? cam.fov / zc : 0);
  const AXX = aspectX();
  return {
    x: W / 2 + x1 * invZ * AXX + cam.px,
    y: H / 2 + y1 * invZ + cam.py,
    zc: dim2 ? -1e6 : zc,
    invZ: invZ
  };
}

/* 一颗星属于哪个星团 / 星系：先按主标题查，查不到再沿 alias 与 ALIAS2KEY 兜 */
function galOf(it) {
  if (typeof GALAXY_OF === "undefined" || !it) return null;
  const hit = GALAXY_OF.get(it.t);
  if (hit) return hit;
  if (typeof ALIAS2KEY !== "undefined") {
    const k = ALIAS2KEY[it.t];
    if (k) { const h2 = GALAXY_OF.get(k); if (h2) return h2; }
  }
  const al = it.alias || [];
  for (let i = 0; i < al.length; i++) {
    const h3 = GALAXY_OF.get(al[i]);
    if (h3) return h3;
    if (typeof ALIAS2KEY !== "undefined") {
      const k2 = ALIAS2KEY[al[i]];
      if (k2) { const h4 = GALAXY_OF.get(k2); if (h4) return h4; }
    }
  }
  return null;
}

/* 建立 星团→[starIndex] / 星系→[starIndex] 的索引（布局变了才重建） */
let CIDX = null, SIDX = null, GALOF = null;
function buildHierIndex() {
  const key = built ? built.N + "|" + built.ids.join(",") : "";
  if (CIDX && key === layoutKey + "#h") return;
  CIDX = new Map(); SIDX = new Map(); GALOF = new Array(built ? built.N : 0);
  if (!built) return;
  for (let i = 0; i < built.N; i++) {
    const g = galOf(built.items[i]);
    GALOF[i] = g;
    if (!g) continue;
    if (!CIDX.has(g.c)) CIDX.set(g.c, []);
    CIDX.get(g.c).push(i);
    if (g.s) {
      if (!SIDX.has(g.s)) SIDX.set(g.s, []);
      SIDX.get(g.s).push(i);
    }
  }
  layoutKey = layoutKey;   /* noop，保持可读 */
  CIDX.__key = key;
}
function hierReady() { return CIDX && CIDX.__key && built && CIDX.__key === built.N + "|" + built.ids.join(","); }

/* 当前层级聚焦的恒星下标集合 */
function memberIdx() {
  return null;   /* 无层级：不聚焦任何子集 */
}

/* 天体位置 = 成员星的质心 */
function centroidOf(list) {
  const p3 = built.pos3;
  let sx = 0, sy = 0, sz = 0;
  for (let k = 0; k < list.length; k++) {
    const i = list[k];
    sx += p3[i * 3]; sy += p3[i * 3 + 1]; sz += p3[i * 3 + 2];
  }
  const n = Math.max(1, list.length);
  return [sx / n, sy / n, sz / n];
}

/* 生成当前层级的天体列表 */
function buildScene() {
  scene3 = [];
  bodyHit = -1;
  /* 无层级：不再生成星团 / 星系天体，整幅图只有作品本身 */
  BODY_R.clear();
  MB_SET = null;
  return;
  /* eslint-disable no-unreachable */
  if (level === "galaxy") {
    for (let ci = 0; ci < GALAXY.clusters.length; ci++) {
      const c = GALAXY.clusters[ci];
      const list = CIDX.get(c.id) || [];
      if (!list.length) continue;
      const p = centroidOf(list);
      scene3.push({
        kind: "cluster", id: c.id, x: p[0], y: p[1], z: p[2],
        name: c.name, en: c.en, desc: c.desc, count: list.length,
        tags: c.tags, subs: c.subs.length
      });
    }
  } else if (level === "cluster" && focusC && typeof CLUSTER_BY_ID !== "undefined") {
    const c = CLUSTER_BY_ID.get(focusC);
    if (c) {
      for (let si = 0; si < c.subs.length; si++) {
        const s = c.subs[si];
        const list = SIDX.get(s.id) || [];
        if (!list.length) continue;
        const p = centroidOf(list);
        scene3.push({
          kind: "sub", id: s.id, x: p[0], y: p[1], z: p[2],
          name: s.name, en: "", desc: "", count: list.length,
          tags: s.tags, subs: 0
        });
      }
    }
  }
  BODY_R.clear();
  MB_SET = null;
  const mi = memberIdx();
  if (mi) { MB_SET = new Set(); for (let k = 0; k < mi.length; k++) MB_SET.add(mi[k]); }
}

/* 取景：把当前层级的点云装进画布，并平移让人群居中 */
function fitRegion() {
  if (!built || !built.pos3) return;
  const p3 = built.pos3, N = built.N;
  const cx = BOX.w / 2, cy = BOX.h / 2, cz = BOX.d / 2;
  const AXX = aspectX();
  const limX = Math.max(110, W * (level === "galaxy" ? 0.46 : 0.40));
  const limY = Math.max(110, H * (level === "galaxy" ? 0.44 : 0.40));
  const mi = memberIdx();
  const idx = mi && mi.length ? mi : null;

  const cyw = Math.cos(cam.yaw), syw = Math.sin(cam.yaw);
  const cpw = Math.cos(cam.pitch), spw = Math.sin(cam.pitch);
  let dist = cam.dist || 3600;

  for (let pass = 0; pass < 8; pass++) {
    let mx = 0, my = 0;
    for (let k = 0; k < (idx ? idx.length : N); k++) {
      const i = idx ? idx[k] : k;
      const x = p3[i * 3] - cx, y = p3[i * 3 + 1] - cy, z = p3[i * 3 + 2] - cz;
      const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
      const y1 = y * cpw - z1 * spw, z2 = y * spw + z1 * cpw;
      const zc = z2 + dist;
      if (zc <= 260) { mx = 1e9; my = 1e9; break; }
      const invZ = cam.fov / zc;
      const ax = Math.abs(x1 * invZ) * AXX, ay = Math.abs(y1 * invZ);
      if (ax > mx) mx = ax;
      if (ay > my) my = ay;
    }
    if (!isFinite(mx) || mx >= 1e9) break;
    const need = Math.max(mx / limX, my / limY);
    if (!isFinite(need) || need <= 0) break;
    dist = Math.max(700, Math.min(18000, dist * need));
    if (Math.abs(need - 1) < 0.02) break;
  }
  /* 用中位点求平移，让区域居中 */
  let px = 0, py = 0, cnt = 0;
  for (let k = 0; k < (idx ? idx.length : N); k++) {
    const i = idx ? idx[k] : k;
    const x = p3[i * 3] - cx, y = p3[i * 3 + 1] - cy, z = p3[i * 3 + 2] - cz;
    const x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
    const y1 = y * cpw - z1 * spw, z2 = y * spw + z1 * cpw;
    const zc = z2 + dist;
    if (zc <= 260) continue;
    const invZ = cam.fov / zc;
    px += x1 * invZ * AXX; py += y1 * invZ;
    cnt++;
  }
  if (cnt) { px = -px / cnt; py = -py / cnt; }
  if (!isFinite(px)) px = 0;
  if (!isFinite(py)) py = 0;

  camTarget.dist = dist;
  camTarget.px = px;
  camTarget.py = py;
  SXY = null;
}

/* 下钻 / 返回 */
function enterCluster(id) { resetView(); notifyPath(); }   /* 无层级：无操作 */
function enterSub(id) { resetView(); notifyPath(); }        /* 无层级：无操作 */
function goUp() { resetView(); notifyPath(); }              /* 无层级：退回全景 */
function goRoot() { resetView(); notifyPath(); }
/* 把当前路径告诉 app.js（面包屑） */
function notifyPath() {
  if (typeof global.__uniPath === "function") global.__uniPath(pathInfo());
}
function pathInfo() {
  return { level: "galaxy", name: "星图", trail: [], flat: true, n: built ? built.N : 0 };
  /* eslint-disable no-unreachable */
  const out = { level: level, name: "银河系", trail: [] };
  if (typeof CLUSTER_BY_ID === "undefined") return out;
  if (focusC) {
    const c = CLUSTER_BY_ID.get(focusC);
    if (c) out.trail.push({ kind: "cluster", id: c.id, name: c.name, en: c.en });
  }
  if (focusS && typeof SUB_BY_ID !== "undefined") {
    const box = SUB_BY_ID.get(focusS);
    if (box) out.trail.push({ kind: "sub", id: focusS, name: box.s.name });
  }
  out.name = out.trail.length ? out.trail[out.trail.length - 1].name : "银河系";
  return out;
}

/* 天体材质：按 id 哈希取一个稳定的恒星色 */
function bodyColor(id) {
  let h = 0;
  for (let i = 0; i < String(id).length; i++) h = (h * 31 + String(id).charCodeAt(i)) & 0xffff;
  const hue = h % 360;
  return { hue: hue, core: "hsl(" + hue + ",88%,74%)", ring: "hsla(" + hue + ",90%,62%,", halo: "hsla(" + hue + ",86%,58%," };
}

/* 天体绘制：glow=true 画辉光层（节点之前），glow=false 画核心+名（节点之后） */
function drawBodies(glow, ts) {
  if (!scene3.length) return;
  if (!glow) BODY_BOXES = [];
  /* 窄屏（手机）天体名字会互相压：只给最大的 5 个留名字，其余靠点击/悬停 */
  /* 加色预算：整屏光晕的「面积总和」不能超过画布的若干倍，
     否则 lighter 叠加必然饱和成纯白（不同机器/显卡/色彩配置下的表现差别很大，
     所以按面积算而不是按固定系数）。这里在画之前先估一遍，超了就统一压 alpha。 */
  let glowBudget = 1;
  if (glow) {
    let area = 0;
    for (let bi = 0; bi < scene3.length; bi++) {
      const oo = scene3[bi];
      const pp = projXyz(oo.x, oo.y, oo.z);
      if (!isFinite(pp.x) || !isFinite(pp.zc)) continue;
      const rr = Math.min(bodyRadiusOf(oo, pp), Math.max(14, Math.min(W, H) * 0.085)) * 2.2;
      area += Math.PI * rr * rr;
    }
    const canvasArea = Math.max(1, W * H);
    glowBudget = Math.min(1, Math.max(0.06, canvasArea * 1.6 / Math.max(1, area)));
  }
  let nameOK = null;
  if (!glow && W < 560 && scene3.length > 5) {
    nameOK = new Set(
      scene3.slice()
        .sort(function (a, b) { return (b.count || 0) - (a.count || 0); })
        .slice(0, 5)
        .map(function (o) { return o.id; })
    );
  }
  for (let b = 0; b < scene3.length; b++) {
    const o = scene3[b];
    const pr = projXyz(o.x, o.y, o.z);
    if (!isFinite(pr.x) || !isFinite(pr.zc)) continue;
    if (pr.x < -400 || pr.x > W + 400 || pr.y < -400 || pr.y > H + 400) continue;
    const radCap = Math.min(W, H) * 0.085;
    const rad = Math.min(bodyRadiusOf(o, pr), Math.max(14, radCap));
    const c = bodyColor(o.id);
    const pulse = 1 + 0.05 * Math.sin(ts / 1400 + b * 2.1);
    const hot = bodyHit === b ? 1.55 : 1;

    if (glow) {
      if (safeMode) continue;   /* 安全模式：不加色、不发光，只留实心天体 */
      /* 曾经用 "lighter"：9 个球的光晕在屏幕上挨近时逐层相加，
         每层 alpha 0.30，三层就 >0.9，九层直接烧成纯白 —— 这是纯数学必然，
         不是某台机器的怪癖。改成 source-over：重叠处只覆盖不累加，
         最大亮度 = 单层亮度，从结构上不可能爆白。 */
      ctx.globalCompositeOperation = "source-over";
      /* 光晕强度按天体数衰减：9 个球同屏时每球只用 1/3 的亮度，
         否则 lighter 叠加会互相累加超过 1.0，整片画布烧成纯白 */
      /* 能量守恒：光晕越大，单位面积亮度必须越低。
         否则一旦半径失控（小画布 + 大 CSS 框、或旧缓存），
         lighter 叠加会把整片画布烧成纯白。这里做两道保险：
         ① gr 硬夹在画布短边的 26% 以内；② 半径越大 alpha 衰减越快。 */
      const grMax = Math.min(W, H) * 0.26;
      let gr = rad * 2.2 * pulse * hot;
      if (gr > grMax) gr = grMax;
      const rK = Math.min(1, Math.pow(60 / Math.max(8, gr), 1.6));
      const gK = EXP * rK * glowBudget / Math.max(1, Math.pow(scene3.length / 3, 0.72));
      const g = safeGrad(pr.x, pr.y, 0, gr);
      g.addColorStop(0, c.core.replace("hsl", "hsla").replace(")", "," + (0.62 * gK).toFixed(3) + ")"));
      g.addColorStop(0.18, c.halo + (0.40 * gK).toFixed(3) + ")");
      g.addColorStop(0.46, c.halo + (0.16 * gK).toFixed(3) + ")");
      g.addColorStop(1, c.halo + "0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(pr.x, pr.y, gr, 0, 6.2832); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      continue;
    }

    /* 核心 */
    const crMax = Math.min(W, H) * 0.15;
    const cr = Math.min(rad * 1.5, crMax);
    const cK = EXP * Math.min(1, Math.pow(52 / Math.max(6, cr), 1.2)) * (0.35 + 0.65 * glowBudget);
    const cg = safeGrad(pr.x, pr.y, 0, cr);
    cg.addColorStop(0, "rgba(255,255,255," + Math.min(0.86, 0.62 * hot * cK).toFixed(3) + ")");
    cg.addColorStop(0.24, c.core);
    cg.addColorStop(0.60, c.halo + (0.42 * cK).toFixed(3) + ")");
    cg.addColorStop(1, c.halo + "0)");
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, cr, 0, 6.2832); ctx.fill();

    /* 环 */
    const r1 = Math.max(1, Math.min(isFinite(rad) ? rad * 1.42 : 8, Math.min(W, H) * 0.16));
    const r2 = Math.max(1, Math.min(isFinite(rad) ? rad * 1.92 : 10, Math.min(W, H) * 0.22));
    ctx.strokeStyle = c.ring + (bodyHit === b ? "0.92)" : "0.44)");
    ctx.lineWidth = bodyHit === b ? 1.9 : 1.1;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, r1, 0, 6.2832); ctx.stroke();
    ctx.strokeStyle = c.ring + "0.16)";
    ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, r2, 0, 6.2832); ctx.stroke();

    /* 名称 + 数量 */
    if (nameOK && !nameOK.has(o.id) && bodyHit !== b) continue;
    const big = o.kind === "cluster";
    const narrow = W < 560;
    const fs = narrow ? (big ? 11.5 : 10.5) : (big ? 13.5 : 12);
    ctx.font = "700 " + fs + "px system-ui,-apple-system,'Segoe UI',sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(240,246,255,0.96)";
    const nw = ctx.measureText(o.name).width;
    ctx.fillText(o.name, pr.x, pr.y + rad * 1.42 + 6);
    ctx.font = "500 " + (narrow ? 9 : 10.5) + "px system-ui,-apple-system,'Segoe UI',sans-serif";
    ctx.fillStyle = "rgba(178,196,232,0.82)";
    const sub = (o.en ? o.en + " · " : "") + o.count + " 部" + (o.subs ? " · " + o.subs + " 个星系" : "");
    ctx.fillText(sub, pr.x, pr.y + rad * 1.42 + 7 + fs + 3);
    /* 记下名字 + 副标题的占用框，让作品名避开它 */
    const sw2 = ctx.measureText(sub).width;
    BODY_BOXES.push({
      x: pr.x - Math.max(nw, sw2) / 2 - 5,
      y: pr.y + rad * 1.42,
      w: Math.max(nw, sw2) + 10,
      h: 6 + fs + 6 + (narrow ? 9 : 10.5) + 6
    });
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }
}

/* 天体半径：按成员在屏幕上的实际散布算，让圈真的圈住自己的星。
   以前用 sqrt(数量) 拍脑袋，结果小团（引力阱 9 部）半径远小于实际散布，
   圈里一颗自己的星都没有，全是邻团的。 */
function bodyRadiusOf(o, pr) {
  /* 半径是按「成员在屏幕上的散布」算的，强依赖当前缩放。
     把 dist 分档塞进缓存键：放大到很近再缩回来时不会沿用旧的大半径
     （那会让 9 个球各自涨到几百像素，叠加后整块画布烧白）。 */
  const zb = Math.round((cam.dist || 4000) / 600);
  const key = o.kind + ":" + o.id + ":" + zb;
  if (!BODY_R.has(key)) {
    let r = 0;
    const list = o.kind === "cluster" ? (CIDX.get(o.id) || []) : (SIDX.get(o.id) || []);
    if (list.length && SXY && SZ) {
      let mx = 0, my = 0;
      for (let k = 0; k < list.length; k++) { mx += SXY[list[k] * 2]; my += SXY[list[k] * 2 + 1]; }
      mx /= list.length; my /= list.length;
      const ds = [];
      for (let k = 0; k < list.length; k++) {
        ds.push(Math.hypot(SXY[list[k] * 2] - mx, SXY[list[k] * 2 + 1] - my));
      }
      ds.sort(function (a, b) { return a - b; });
      r = ds[Math.floor(ds.length * 0.9)] || 0;
    }
    BODY_R.set(key, Math.max(26, Math.min(200, r * 1.05 + 12)));
  }
  const base = BODY_R.get(key);
  /* 透视缩放：远的球自然小一点，但不要剧烈变化 */
  const zs = pr && pr.invZ > 0 ? Math.max(0.55, Math.min(1.5, pr.invZ * 1900)) : 1;
  return Math.max(22, base * zs);
}

/* 天体的点击命中 */
function bodyHitTest(mx, my) {
  let best = -1, bestZ = 1e9;
  for (let b = 0; b < scene3.length; b++) {
    const o = scene3[b];
    const pr = projXyz(o.x, o.y, o.z);
    if (!isFinite(pr.x)) continue;
    const radCap = Math.min(W, H) * 0.085;
    const rad = Math.min(bodyRadiusOf(o, pr), Math.max(14, radCap));
    const r = Math.max(20, rad * 1.28) * HIT_PAD;
    const dx = mx - pr.x, dy = my - pr.y;
    if (dx * dx + dy * dy <= r * r) {
      if (pr.zc < bestZ) { bestZ = pr.zc; best = b; }
    }
  }
  return best;
}

/* ---------------- 分数 ---------------- */
function scoreOf(i) {
  const it = built.items[i];
  if (!it) return null;
  let s = it.s;
  if (userOv) {
    const o = userOv(it);
    if (o && o.s !== undefined && o.s !== null) s = o.s;
  }
  return (s === null || s === undefined) ? null : Number(s);
}

/* ---------------- 主绘制 ---------------- */
function draw(ts) {
  if (!built || !ctx) return;
  flowPhase = ts;

  /* 相机缓动到目标 + 惯性 + 空闲自转 */
  if (dim2) {
    /* 二维：锁死朝向，只允许平移与推拉 */
    cam.yaw = 0; cam.pitch = 0; camTarget.yaw = 0; camTarget.pitch = 0;
    spinVel.yaw = 0; spinVel.pitch = 0;
  } else {
    const idle = ts - lastInteract > 2600;
    if (idle && autoSpin) camTarget.yaw += 0.00022;
    if (spinVel.yaw || spinVel.pitch) {
      camTarget.yaw += spinVel.yaw;
      camTarget.pitch += spinVel.pitch;
      spinVel.yaw *= 0.90;
      spinVel.pitch *= 0.90;
      if (Math.abs(spinVel.yaw) < 2e-4 && Math.abs(spinVel.pitch) < 2e-4) { spinVel.yaw = 0; spinVel.pitch = 0; }
    }
  }
  if (panVel.x || panVel.y) {
    /* 惯性同样要写进 camTarget，否则会被下面的缓动拉回（2026-11-30 修） */
    cam.px += panVel.x; cam.py += panVel.y;
    camTarget.px = (camTarget.px || 0) + panVel.x;
    camTarget.py = (camTarget.py || 0) + panVel.y;
    panVel.x *= 0.93; panVel.y *= 0.93;
    if (Math.abs(panVel.x) < 0.1 && Math.abs(panVel.y) < 0.1) { panVel.x = 0; panVel.y = 0; }
  }
  cam.pitch = Math.max(-1.35, Math.min(1.35, cam.pitch));
  camTarget.pitch = Math.max(-1.35, Math.min(1.35, camTarget.pitch));
  cam.yaw += (camTarget.yaw - cam.yaw) * 0.18;
  cam.pitch += (camTarget.pitch - cam.pitch) * 0.18;
  cam.dist += (camTarget.dist - cam.dist) * 0.12;
  cam.px += ((camTarget.px || 0) - cam.px) * 0.14;
  cam.py += ((camTarget.py || 0) - cam.py) * 0.14;

  project();

  const isActive = function (i) {
    if (!activeIds) return true;
    return activeIds.has(built.ids[i]);
  };
  const lit = litSet;

  /* ---- 背景 ---- */
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#000105";
  ctx.fillRect(0, 0, W, H);

  const bg = ctx.createRadialGradient(W * 0.5, H * 0.46, 0, W * 0.5, H * 0.46, Math.max(W, H) * 0.74);
  bg.addColorStop(0, "rgba(24,16,52,0.60)");
  bg.addColorStop(0.42, "rgba(9,9,30,0.32)");
  bg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* ---- 体积光：两团随视角漂移的深空色块 ---- */
  ctx.globalCompositeOperation = "source-over";
  const t1 = ts / 21000, t2 = ts / 29000;
  const ax1 = W * (0.28 + 0.05 * Math.sin(t1)), ay1 = H * (0.32 + 0.06 * Math.cos(t1 * 0.8));
  const ax2 = W * (0.74 + 0.05 * Math.cos(t2)), ay2 = H * (0.68 + 0.05 * Math.sin(t2 * 0.9));
  const bl1 = ctx.createRadialGradient(ax1, ay1, 0, ax1, ay1, Math.max(W, H) * 0.64);
  const safeK = safeMode ? 0.45 : 1;
  bl1.addColorStop(0, "rgba(26,86,148," + (0.16 * EXP * safeK).toFixed(3) + ")");
  bl1.addColorStop(0.5, "rgba(18,46,106," + (0.06 * EXP).toFixed(3) + ")");
  bl1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bl1;
  ctx.fillRect(0, 0, W, H);
  const bl2 = ctx.createRadialGradient(ax2, ay2, 0, ax2, ay2, Math.max(W, H) * 0.60);
  bl2.addColorStop(0, "rgba(122,28,122," + (0.14 * EXP).toFixed(3) + ")");
  bl2.addColorStop(0.5, "rgba(72,16,92," + (0.05 * EXP).toFixed(3) + ")");
  bl2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bl2;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "source-over";

  /* ---- 远处星野（背景层，随视角做视差） ---- */
  if (starCache) {
    const par = cam.yaw * 60 + cam.px * 0.08;
    const parY = cam.pitch * 40 + cam.py * 0.08;
    const a = starCache.arr;
    for (let i = 0; i < starCache.n; i++) {
      const x = (((a[i * 5] + par) % W) + W) % W;
      const y = (((a[i * 5 + 1] + parY) % H) + H) % H;
      const r = a[i * 5 + 2];
      const tw = 0.6 + 0.4 * Math.sin(ts / 1300 + a[i * 5 + 4]);
      const al = a[i * 5 + 3] * tw;
      ctx.fillStyle = "rgba(188,204,255," + (al * 0.58 * EXP).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.2832);
      ctx.fill();
    }
  }

  /* ---- 三维星云：逐层按透视缩放绘制，形成厚度 ---- */
  if (NEB_LAYERS.length) {
    /* 6 层星云以前用 "lighter" 叠：每层最亮 0.92，三层就过 2.7，
       屏幕上必然烧白。改成 source-over，重叠处只取最亮那层。 */
    ctx.globalCompositeOperation = "source-over";
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const breath = 0.85 + 0.09 * Math.sin(ts / 2500);
    const filtering = activeIds && activeIds.size > 0 && activeIds.size < built.N;
    const dimMul = filtering ? 0.46 : 1;
    /* 二维模式下所有层缩放相同，会 6 层叠在同一个位置 -> 压暗，否则一片惨白 */
    const flatMul = dim2 ? 0.30 : 1;

    /* 各层按深度排序（远 → 近），先画远 */
    const order = NEB_LAYERS.slice().sort(function (a, b) { return a.zc - b.zc; });
    for (let li = 0; li < order.length; li++) {
      const L = order[li];
      const invZ = layerProject(L.zc);
      if (invZ <= 0) continue;
      /* 世界盒在该深度的屏幕尺寸 */
      const sw = BOX.w * invZ * aspectX(), sh = BOX.h * invZ;
      /* 该层中心投影位置：z 分层只影响缩放，xy 中心仍在原点 */
      const oxp = W / 2 + cam.px - sw / 2;
      const oyp = H / 2 + cam.py - sh / 2;
      /* 远层稍微放大铺开，近层收紧 */
      const spread = dim2 ? 1.06 : 1.20 + (1 - L.zc) * 0.30;
      /* 能量守恒护栏：贴图源分辨率只有 ~264x150，被放大到几倍画布时
         逐像素叠加 6 层 lighter 会直接饱和成纯白。按「绘制面积 / 画布面积」
         开方衰减 alpha，并把单层绘制尺寸夹在画布 2.2 倍以内。 */
      let dw = sw * spread, dh = sh * spread;
      const overArea = Math.max(1, (dw * dh) / Math.max(1, W * H));
      const eK = Math.min(1, 1 / Math.sqrt(overArea));
      const maxW = W * 2.2, maxH = H * 2.2;
      const shrink = Math.min(1, maxW / Math.max(1, dw), maxH / Math.max(1, dh));
      dw *= shrink; dh *= shrink;
      ctx.globalAlpha = Math.min(1, L.alpha * breath * dimMul * flatMul * eK * EXP * (safeMode ? 0.30 : 1) * (dim2 ? 1 : (0.52 + 0.48 * L.zc)));
      ctx.drawImage(L.canvas,
        W / 2 + cam.px - dw / 2, H / 2 + cam.py - dh / 2,
        dw, dh);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  /* ---- 天体辉光层（在节点之前，让星团像真的发光体） ---- */
  if (level !== "star" && scene3.length) drawBodies(true, ts);

  /* ---- 连边（按深度排序，远的先画） ---- */
  ctx.globalCompositeOperation = "source-over";
  const edges = built.edges;
  const eidx = [];
  for (let e = 0; e < edges.length; e++) {
    eidx.push(e);
  }
  /* 用两端平均深度排序 */
  eidx.sort(function (ea, eb) {
    const A1 = edges[ea], B1 = edges[eb];
    return (SZ[B1.a] + SZ[B1.b]) - (SZ[A1.a] + SZ[A1.b]);
  });

  const baseA = Math.min(1, 0.40 + cam.dist / 3600 * 0.18);
  for (let k = 0; k < eidx.length; k++) {
    const e = eidx[k];
    const A = edges[e].a, B = edges[e].b, s = edges[e].s;
    const ia = isActive(A), ib = isActive(B);
    if (!ia && !ib) continue;
    const x1 = SXY[A * 2], y1 = SXY[A * 2 + 1];
    const x2 = SXY[B * 2], y2 = SXY[B * 2 + 1];
    if (!isFinite(x1) || !isFinite(x2)) continue;
    if (x1 < -200 && x2 < -200) continue;
    if (x1 > W + 200 && x2 > W + 200) continue;
    if (y1 < -200 && y2 < -200) continue;
    if (y1 > H + 200 && y2 > H + 200) continue;

    /* 深度衰减：越远越淡，这是 3D 感的关键 */
    const zAvg = (SZ[A] + SZ[B]) * 0.5;
    const zNear = cam.dist - BOX.d * 0.55, zFar = cam.dist + BOX.d * 0.55;
    let fog = 1 - (zAvg - zNear) / Math.max(1, zFar - zNear);
    fog = fog < 0.07 ? 0.07 : fog > 1 ? 1 : fog;

    let al = baseA * (s - 0.16) * 2.1 * (0.26 + 0.74 * fog);
    if (lit) {
      const on = (lit.has(A) && lit.has(B));
      al *= on ? 2.5 : 0.16;
    } else if (!ia || !ib) {
      al *= 0.20;
    }
    if (MB_SET && (!MB_SET.has(A) || !MB_SET.has(B))) al *= 0.10;
    if (al <= 0.004) continue;
    if (al > 0.74) al = 0.74;

    const mx = (x1 + x2) * 0.5, my = (y1 + y2) * 0.5;
    const nx = -(y2 - y1), ny = (x2 - x1);
    const nl = Math.sqrt(nx * nx + ny * ny) || 1;
    const bow = 0.05 * Math.min(70, nl);
    const ctrlx = mx + (nx / nl) * bow, ctrly = my + (ny / nl) * bow;

    ctx.strokeStyle = "rgba(148,180,255," + al.toFixed(3) + ")";
    ctx.lineWidth = (0.40 + s * 0.92) * (0.42 + 0.58 * fog);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(ctrlx, ctrly, x2, y2);
    ctx.stroke();

    if (s > 0.42 && al > 0.05) {
      const spd = 0.00015 + s * 0.00022;
      const g2p = ((ts * spd) + e * 0.137) % 1;
      const tt = g2p, it2 = 1 - tt;
      const px = it2 * it2 * x1 + 2 * it2 * tt * ctrlx + tt * tt * x2;
      const py = it2 * it2 * y1 + 2 * it2 * tt * ctrly + tt * tt * y2;
      const rs = 1.2 + s * 2.2;
      const gg = ctx.createRadialGradient(px, py, 0, px, py, rs * 3.4);
      gg.addColorStop(0, "rgba(200,224,255," + (0.52 * al + 0.16).toFixed(3) + ")");
      gg.addColorStop(0.42, "rgba(140,180,255," + (0.18 * al).toFixed(3) + ")");
      gg.addColorStop(1, "rgba(120,160,255,0)");
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.arc(px, py, rs * 3.4, 0, 6.2832);
      ctx.fill();
    }
  }

  /* ---- 节点：按深度从远到近绘制（画家算法） ---- */
  const N = built.N;
  const order = [];
  for (let i = 0; i < N; i++) order.push(i);
  /* 画家算法：先画远的（SZ 大），同深度里低分先画，高分层叠在上 */
  order.sort(function (a, b) {
    const dz = SZ[b] - SZ[a];
    if (Math.abs(dz) > 0.5) return dz;
    const va = scoreOf(a), vb = scoreOf(b);
    const sa = va === null ? -1 : va, sb = vb === null ? -1 : vb;
    return sa - sb;
  });

  const zNear = cam.dist - BOX.d * 0.55, zFar = cam.dist + BOX.d * 0.55;

  for (let oi = 0; oi < order.length; oi++) {
    const i = order[oi];
    const x = SXY[i * 2], y = SXY[i * 2 + 1];
    if (!isFinite(x) || !isFinite(y)) continue;
    if (x < -100 || x > W + 100 || y < -100 || y > H + 100) continue;

    /* 深度雾：远处暗 */
    let fog = 1 - (SZ[i] - zNear) / Math.max(1, zFar - zNear);
    fog = fog < 0.09 ? 0.09 : fog > 1 ? 1 : fog;

    const s = scoreOf(i);
    const on = isActive(i);
    const col = scoreColor(s);
    const persp = SS[i] * 1.0;
    /* 尺寸随透视变化：近大远小。
       单层星图里每颗星就是一部作品，没打分的也得能看见。
       另外 465 颗星铺满整屏，小屏上得比大屏更大才看得清，所以按画布短边再放一道。 */
    const starK = Math.max(0.95, Math.min(1.85, Math.min(W, H) / 620));
    const base = (2.55 + (s === null ? 0.55 : 0.45 + s * 1.22)) * (0.58 + persp * 0.86) * starK;
    const puls = 1 + 0.055 * Math.sin(ts / 880 + i * 1.7);

    const filtering = activeIds && activeIds.size > 0 && activeIds.size < built.N;
    let alpha = on ? (filtering ? 1.16 : 1) : (filtering ? 0.10 : 0.30);
    alpha *= (0.46 + 0.54 * fog);
    if (MB_SET && !MB_SET.has(i)) alpha *= 0.14;
    /* 无层级：作品本身就是主角，不再压暗 */
    if (alpha > 1) alpha = 1;
    if (lit) alpha *= (lit.has(i) ? 1 : 0.20);

    if (s !== null && s >= 3.5 && on) {
      const gr = base * 6.0 * puls * (lit && lit.has(i) ? 1.4 : 1);
      const g = safeGrad(x, y, 0, gr);
      g.addColorStop(0, rgba(col, 0.62 * alpha));
      g.addColorStop(0.30, rgba(col, 0.26 * alpha));
      g.addColorStop(0.62, rgba(col, 0.075 * alpha));
      g.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, gr, 0, 6.2832);
      ctx.fill();
    }

    /* 星点本体：太小的话 465 颗看下去像灰尘，给一个 1.5px 下限 */
    const coreR = Math.max(1.5, base * puls);
    const rec = RECS && RECS[i];
    if (rec && rec.set && on) {
      const hh = hueOf(rec.set);
      ctx.strokeStyle = "hsla(" + hh + ",72%,62%," + (0.28 * alpha).toFixed(3) + ")";
      ctx.lineWidth = 0.85 * (0.5 + persp * 0.7);
      ctx.beginPath();
      ctx.arc(x, y, base * puls * 1.85, 0, 6.2832);
      ctx.stroke();
    }

    ctx.fillStyle = rgba(col, (s === null ? 0.62 : 0.96) * alpha);
    ctx.beginPath();
    ctx.arc(x, y, coreR, 0, 6.2832);
    ctx.fill();

    if (s !== null && s >= 4.5) {
      ctx.fillStyle = "rgba(255,255,255," + (0.84 * alpha).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1, coreR * 0.42), 0, 6.2832);
      ctx.fill();
    }

    if (s !== null && s >= 4.5 && on) {
      const arms = s >= 5 ? 3 : 2;
      const len = base * (s >= 5 ? 7.0 : 4.4) * puls;
      ctx.globalCompositeOperation = "lighter";
      for (let ai = 0; ai < arms; ai++) {
        const ang = (Math.PI / arms) * ai + (s >= 5 ? ts / 9000 : 0);
        const ddx = Math.cos(ang), ddy = Math.sin(ang);
        const g2 = ctx.createLinearGradient(x - ddx * len, y - ddy * len, x + ddx * len, y + ddy * len);
        g2.addColorStop(0, rgba(col, 0));
        g2.addColorStop(0.5, rgba(col, 0.40 * alpha));
        g2.addColorStop(1, rgba(col, 0));
        ctx.strokeStyle = g2;
        ctx.lineWidth = (s >= 5 ? 1.10 : 0.76) * (0.5 + persp * 0.7);
        ctx.beginPath();
        ctx.moveTo(x - ddx * len, y - ddy * len);
        ctx.lineTo(x + ddx * len, y + ddy * len);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }

    if (s === 0) {
      const d = base * 2.2;
      ctx.strokeStyle = rgba([255, 90, 90], 0.85 * alpha);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d);
      ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d);
      ctx.stroke();
    }
  }

  /* ---- 天体核心与名称（在节点之后，压在最上层） ---- */
  if (level !== "star" && scene3.length) drawBodies(false, ts);

  /* ---- 高亮环 ---- */
  if (lit && lit.size) {
    lit.forEach(function (i) {
      const x = SXY[i * 2], y = SXY[i * 2 + 1];
      if (!isFinite(x)) return;
      const s = scoreOf(i);
      const base = (2.05 + (s === null ? 0 : s * 1.36)) * (0.55 + SS[i] * 0.90);
      ctx.strokeStyle = "rgba(210,228,255,0.50)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, base * 3.4, 0, 6.2832);
      ctx.stroke();
    });
  }

  /* ---- 悬停定位环 ---- */
  if (hover.i >= 0 && hover.i < N) {
    const x = SXY[hover.i * 2], y = SXY[hover.i * 2 + 1];
    const s = scoreOf(hover.i);
    const base = (2.05 + (s === null ? 0 : s * 1.36)) * (0.55 + SS[hover.i] * 0.90);
    ctx.strokeStyle = "rgba(255,255,255,0.80)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, base * 2.6 + 4, 0, 6.2832);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.arc(x, y, base * 2.6 + 13, 0, 6.2832);
    ctx.stroke();
  }

  /* ---- 标签 ---- */
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  /* 单层：不再有星团/星系名占地方，所以打过分的都标出来，
     拉近时连 3.5 分的也给名字。 */
  const minS = cam.dist < 2600 ? 3.5 : cam.dist < 4200 ? 4.0 : 4.5;
  /* 作品名必须避开星团/星系的名字，否则窄屏上会糊成一团 */
  const placed = BODY_BOXES.slice();
  const narrowView = W < 560;
  const labelMax = cam.dist < 2200 ? 110 : cam.dist < 3000 ? 76 : cam.dist < 5200 ? 48 : (narrowView ? 20 : 34);
  let drawn = 0;

  function tryLabel(i, force) {
    if (drawn >= labelMax && !force) return;
    const s = scoreOf(i);
    if (!force && !(s !== null && s >= minS)) return;
    if (!force && !isActive(i)) return;
    const x = SXY[i * 2], y = SXY[i * 2 + 1];
    if (!isFinite(x) || x < -40 || x > W - 20 || y < 0 || y > H) return;
    const t = built.items[i].t;
    const txt = t.length > 16 ? t.slice(0, 15) + "…" : t;
    ctx.font = force ? "600 13px system-ui,-apple-system,'Segoe UI',sans-serif"
                     : "500 11px system-ui,-apple-system,'Segoe UI',sans-serif";
    const w = ctx.measureText(txt).width;
    const bw = w + 10, bh = force ? 20 : 16;
    const cands = [
      [x + 8, y - bh / 2],
      [x - bw - 8, y - bh / 2],
      [x - bw / 2, y - bh - 8],
      [x - bw / 2, y + 8]
    ];
    let box = null;
    for (let c = 0; c < cands.length; c++) {
      const b = { x: cands[c][0], y: cands[c][1], w: bw, h: bh };
      let bad = false;
      for (let p = 0; p < placed.length; p++) {
        const q = placed[p];
        if (b.x < q.x + q.w && b.x + b.w > q.x && b.y < q.y + q.h && b.y + b.h > q.y) { bad = true; break; }
      }
      if (!bad) { box = b; break; }
    }
    if (!box) return;
    placed.push(box);
    drawn++;

    const col = scoreColor(s);
    ctx.fillStyle = force ? "rgba(8,10,22,0.84)" : "rgba(6,8,18,0.52)";
    ctx.beginPath();
    const rr = 3;
    ctx.moveTo(box.x + rr, box.y);
    ctx.arcTo(box.x + box.w, box.y, box.x + box.w, box.y + box.h, rr);
    ctx.arcTo(box.x + box.w, box.y + box.h, box.x, box.y + box.h, rr);
    ctx.arcTo(box.x, box.y + box.h, box.x, box.y, rr);
    ctx.arcTo(box.x, box.y, box.x + box.w, box.y, rr);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = force ? "rgba(238,244,255,0.98)" : rgba(col, 0.90);
    ctx.textBaseline = "middle";
    ctx.fillText(txt, box.x + 5, box.y + bh / 2 + 0.5);
  }

  exposureGovern(false);

  if (hover.i >= 0) tryLabel(hover.i, true);
  /* 近的先放标签 */
  const byDepth = order.slice().sort(function (a, b) { return SZ[a] - SZ[b]; });
  for (let oi = 0; oi < byDepth.length; oi++) tryLabel(byDepth[oi], false);

  /* ---- 暗角 ---- */
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  const vg = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.32, W * 0.5, H * 0.5, Math.max(W, H) * 0.80);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(0.70, "rgba(0,0,0,0.24)");
  vg.addColorStop(1, "rgba(0,0,0,0.68)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  /* ---- 末帧兜底：成品再检查一次白像素 ---- */
  finalVeil();

  /* ---- 右下角计数 + 视角指示 ---- */
  ctx.font = "500 10.5px system-ui,-apple-system,'Segoe UI',sans-serif";
  ctx.fillStyle = "rgba(150,172,220,0.40)";
  ctx.textBaseline = "alphabetic";
  const cnt = activeIds ? activeIds.size : built.N;
  ctx.fillText(cnt + " / " + built.N, W - 54, H - 16);
  ctx.font = "500 9px system-ui,-apple-system,'Segoe UI',sans-serif";
  ctx.fillStyle = "rgba(120,140,190,0.34)";
  ctx.fillText("v" + BUILD + (safeMode ? " · safe" : ""), 12, H - 16);
}

/* ---------------- 命中测试（近的优先） ---------------- */
function hitTest(mx, my) {
  if (!built) return -1;
  let best = -1, bestZ = 1e18;
  for (let i = 0; i < built.N; i++) {
    const x = SXY[i * 2], y = SXY[i * 2 + 1];
    if (!isFinite(x)) continue;
    const s = scoreOf(i);
    const persp = SS[i] || 0;
    const r = ((2.05 + (s === null ? 0 : s * 1.36)) * (0.55 + persp * 0.90) * 2.2 + 8) * HIT_PAD;
    const dx = x - mx, dy = y - my;
    if (dx * dx + dy * dy <= r * r) {
      /* 多个重叠时取最近的（SZ 最小） */
      if (SZ[i] < bestZ) { bestZ = SZ[i]; best = i; }
    }
  }
  return best;
}

function hitTestWithBody(mx, my) {
  if (level !== "star" && scene3.length) {
    const b = bodyHitTest(mx, my);
    if (b >= 0) return { body: b, star: -1 };
  }
  return { body: -1, star: hitTest(mx, my) };
}

function sharedTags(i, j) {
  if (typeof Atoms2.tagsForItem !== "function" || !built) return [];
  if (!sharedTags.cache) sharedTags.cache = new Map();
  const ki = built.ids[i];
  if (!sharedTags.cache.has(ki)) {
    sharedTags.cache.set(ki, new Set(Atoms2.tagsForItem(built.items[i])));
  }
  const set = sharedTags.cache.get(ki);
  const other = Atoms2.tagsForItem(built.items[j]);
  const out = [];
  for (let k = 0; k < other.length && out.length < 4; k++) if (set.has(other[k])) out.push(other[k]);
  return out.map(function (c) { return TAG_DEF[c] || c; });
}

function buildLit(i) {
  if (!built || i < 0) { litSet = null; return; }
  const set = new Set();
  set.add(i);
  const nb = built.neighbors[i] || [];
  for (let k = 0; k < Math.min(8, nb.length); k++) set.add(nb[k].j);
  litSet = set;
}

const tip = { el: null };

function ensureTip() {
  if (tip.el) return tip.el;
  const d = document.createElement("div");
  d.className = "u2-tip";
  document.body.appendChild(d);
  tip.el = d;
  return d;
}

function showTip(i, mx, my) {
  const el = ensureTip();
  const it = built.items[i];
  const s = scoreOf(i);
  const rec = Atoms2.recOf(it.t) || [];
  const ax = Atoms2.AXES;

  let h = '<div class="t2-name">' + escapeHtml(it.t) + "</div>";
  h += '<div class="t2-sub">' + (it.y || "—") + " · " + (it.cat === "manga" ? "漫画" : it.cat === "anime" ? "动画" : it.cat === "afilm" ? "剧场版" : it.cat === "west" ? "欧美" : it.cat === "drama" ? "剧集" : "电影");
  if (s !== null) h += ' · <b class="t2-s' + String(s).replace(".", "") + '">' + s + "</b>";
  h += "</div>";

  if (typeof Atoms2.tagsForItem === "function") {
    const codes = Atoms2.tagsForItem(it).slice(0, 12);
    if (codes.length) {
      h += '<div class="t2-tags">';
      for (let k = 0; k < codes.length; k++) {
        h += '<span class="t2-tg">' + escapeHtml(TAG_DEF[codes[k]] || codes[k]) + "</span>";
      }
      h += "</div>";
    }
  }

  h += '<div class="t2-axes">';
  for (let k = 0; k < ax.length; k++) {
    const v = rec[ax[k].i];
    if (!v || v === "-") continue;
    h += '<span class="t2-ax"><i>' + escapeHtml(ax[k].n) + "</i>" + escapeHtml(Atoms2.valName(ax[k].k, v)) + "</span>";
  }
  h += "</div>";

  const nb = built.neighbors[i] || [];
  if (nb.length) {
    h += '<div class="t2-near">最近 · ';
    for (let k = 0; k < Math.min(4, nb.length); k++) {
      const j = nb[k].j;
      const share = sharedTags(i, j);
      h += '<span class="t2-nei">' + escapeHtml(built.items[j].t) + '<em>' + Math.round(nb[k].s * 100) + "%</em>"
        + (share.length ? '<u>' + escapeHtml(share.slice(0, 3).join("·")) + "</u>" : "") + "</span>";
    }
    h += "</div>";
  }
  el.innerHTML = h;
  el.classList.add("on");

  const r = el.getBoundingClientRect();
  let x = mx + 18, y = my + 16;
  if (x + r.width > W + 40) x = mx - r.width - 18;
  if (y + r.height > global.innerHeight - 10) y = my - r.height - 16;
  if (x < 8) x = 8;
  if (y < 8) y = 8;
  el.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
}

function hideTip() {
  if (tip.el) tip.el.classList.remove("on");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;";
  });
}

/* ---------------- 交互：拖动 = 旋转视角 ---------------- */
let drag = null;

function bind() {
  if (!canvas) return;

  canvas.addEventListener("pointerdown", function (e) {
    /* setPointerCapture 在没有活跃指针时会抛 NotFoundError，
       抛了就会把整个 handler 打断（drag 建不起来 → 拖不动）。
       真实鼠标/触屏不会触发，但合成事件、某些 WebView、以及
       指针已被别处 capture 的情况下会（2026-11-30 加固） */
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    drag = {
      down: true, moved: false,
      x: e.clientX, y: e.clientY,
      lx: e.clientX, ly: e.clientY,
      vyaw: 0, vpitch: 0,
      pan: e.shiftKey || e.button === 2,
      t: performance.now()
    };
    spinVel.yaw = 0; spinVel.pitch = 0;
    lastInteract = performance.now();
  });

  canvas.addEventListener("pointermove", function (e) {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    lastInteract = performance.now();

    if (drag && drag.down) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      if (drag.pan || dim2) {
        /* Shift / 右键 / 二维模式：平移
           ⚠️ 必须同时写 camTarget，否则渲染循环里
           cam.px += (camTarget.px - cam.px) * 0.14 会把刚拖出去的距离按 14%/帧拉回 0，
           表现就是「拖一下就弹回去」（2026-11-30 修） */
        cam.px += dx; cam.py += dy;
        camTarget.px = (camTarget.px || 0) + dx;
        camTarget.py = (camTarget.py || 0) + dy;
        panVel.x = panVel.x * 0.5 + dx * 0.5;
        panVel.y = panVel.y * 0.5 + dy * 0.5;
      } else {
        /* 左键：真正三维旋转 —— 水平拖动绕 Y 轴，垂直拖动绕 X 轴 */
        const k = 0.0052;
        const dyaw = dx * k;
        const dpitch = -dy * k;
        camTarget.yaw += dyaw;
        camTarget.pitch += dpitch;
        cam.yaw += dyaw * 0.6;
        cam.pitch += dpitch * 0.6;
        cam.pitch = Math.max(-1.35, Math.min(1.35, cam.pitch));
        camTarget.pitch = Math.max(-1.35, Math.min(1.35, camTarget.pitch));
        drag.vyaw = drag.vyaw * 0.55 + dyaw * 0.45;
        drag.vpitch = drag.vpitch * 0.55 + dpitch * 0.45;
      }
      drag.x = e.clientX; drag.y = e.clientY;
      drag.lx = e.clientX; drag.ly = e.clientY;
      drag.t = performance.now();
      SXY = null;
      if (drag.moved) { hideTip(); hover.i = -1; litSet = null; }
      return;
    }

    const i = hitTest(mx, my);
    if (i !== hover.i) {
      hover.i = i;
      buildLit(i >= 0 ? i : -1);
    }
    if (i >= 0) { showTip(i, mx, my); canvas.style.cursor = "pointer"; }
    else { hideTip(); canvas.style.cursor = drag && drag.pan ? "grabbing" : "grab"; }
  });

  canvas.addEventListener("pointerup", function (e) {
    /* 双指手势刚结束时的那次 pointerup 不能当"点了一下"：
       否则会命中星团球并 enterCluster() → fitRegion() 把刚放大的镜头又打回去 */
    if (pinch || performance.now() - pinchEndAt < 500) {
      pinchEndAt = performance.now();
      drag = null;
      return;
    }
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    const wasMoved = drag && drag.moved;
    if (wasMoved && drag) {
      /* 甩动惯性：抬手后视角继续转一小段（幅度必须收敛，否则一次拖动会转过头） */
      if (Math.abs(drag.vyaw) > 0.0009 || Math.abs(drag.vpitch) > 0.0009) {
        spinVel.yaw = drag.vyaw * 0.26;
        spinVel.pitch = drag.vpitch * 0.26;
      }
    }
    drag = null;
    if (wasMoved) return;
    const hr = hitTestWithBody(mx, my);
    if (hr.body >= 0) {
      const o = scene3[hr.body];
      hideTip();
      if (o.kind === "cluster") enterCluster(o.id);
      else if (o.kind === "sub") enterSub(o.id);
      return;
    }
    const i = hr.star;
    if (i >= 0 && typeof global.openModal === "function") {
      hideTip();
      global.openModal(built.ids[i]);
    }
  });

  canvas.addEventListener("pointermove", function (e) {
    if (level === "star" || !scene3.length) { bodyHit = -1; return; }
    const r = canvas.getBoundingClientRect();
    bodyHit = bodyHitTest(e.clientX - r.left, e.clientY - r.top);
    canvas.style.cursor = bodyHit >= 0 ? "pointer" : (dim2 ? "grab" : "grab");
  }, { passive: true });

  canvas.addEventListener("pointerleave", function () {
    hover.i = -1; litSet = null; drag = null; hideTip();
  });

  canvas.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  canvas.addEventListener("wheel", function (e) {
    e.preventDefault();
    /* 触屏 pinch 会被合成成带 ctrlKey 的 wheel；触屏后一小段内的 wheel 也不是用户滚轮 */
    if (e.ctrlKey) return;
    if (performance.now() - lastTouchAt < 500) return;
    lastInteract = performance.now();
    /* 推拉相机（dolly），不是缩放贴图 */
    const k = Math.exp(e.deltaY * 0.0011);
    const rg = distRange();
    camTarget.dist = Math.max(rg.min, Math.min(rg.max, camTarget.dist * k));
  }, { passive: false });

  canvas.addEventListener("dblclick", function () {
    resetView();
  });

  /* 触屏：单指旋转（二维平移）、双指推拉 + 跟随中点平移、双击推近/复位 */
  let pinch = null;
  let pinchEndAt = 0;   /* 最近一次双指手势结束时刻：用来把双指当成"不是双击" */
  function touchMid(e) {
    const a = e.touches[0], b = e.touches[1];
    return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
  }
  canvas.addEventListener("touchstart", function (e) {
    lastInteract = performance.now();
    lastTouchAt = lastInteract;
    if (e.touches.length === 2) {
      const a = e.touches[0], b = e.touches[1];
      const m = touchMid(e);
      pinch = {
        d: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
        dist: camTarget.dist,
        mx: m.x, my: m.y, px: cam.px, py: cam.py
      };
      drag = null;   /* 双指时不要再让单指旋转逻辑抢事件 */
    }
  }, { passive: true });
  canvas.addEventListener("touchmove", function (e) {
    lastInteract = performance.now();
    lastTouchAt = lastInteract;
    if (e.touches.length === 2 && pinch) {
      if (e.cancelable) e.preventDefault();
      const a = e.touches[0], b = e.touches[1];
      const d = Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY));
      const rg = distRange();
      /* 手指间距变大 → d 变大 → dist 变小 → 拉近（放大） */
      camTarget.dist = Math.max(rg.min, Math.min(rg.max, pinch.dist * (pinch.d / d)));
      const m = touchMid(e);
      cam.px = pinch.px + (m.x - pinch.mx);
      cam.py = pinch.py + (m.y - pinch.my);
      camTarget.px = cam.px; camTarget.py = cam.py;
      SXY = null;
    }
  }, { passive: false });
  canvas.addEventListener("touchend", function (e) {
    lastTouchAt = performance.now();
    if (e.touches.length < 2) {
      if (pinch) pinchEndAt = performance.now();
      pinch = null;
    }
  }, { passive: true });
  canvas.addEventListener("touchcancel", function () {
    if (pinch) pinchEndAt = performance.now();
    pinch = null;
  }, { passive: true });

  /* 触屏双击：还远就推近一档，已经够近就复位（touch-action:none 下 dblclick 不可靠） */
  let tapT = 0, tapX = 0, tapY = 0;
  canvas.addEventListener("pointerup", function (e) {
    if (e.pointerType === "mouse") return;
    /* 只认单指轻点：多指（双指缩放/平移）抬起时不能算双击，否则会莫名放大 */
    if (e.isPrimary === false) return;
    const now = performance.now();
    if (now - pinchEndAt < 500) { tapT = 0; return; }
    const dx = e.clientX - tapX, dy = e.clientY - tapY;
    if (now - tapT < 330 && dx * dx + dy * dy < 1600) {
      tapT = 0;
      lastInteract = performance.now();
      const rg = distRange();
      if (camTarget.dist > rg.min * 1.7) {
        camTarget.dist = Math.max(rg.min, camTarget.dist / 2.3);
      } else {
        const d = fitDist();
        cam.dist = d; camTarget.dist = d;
        cam.px = 0; cam.py = 0; camTarget.px = 0; camTarget.py = 0;
      }
      SXY = null;
      return;
    }
    tapT = now; tapX = e.clientX; tapY = e.clientY;
  });

  canvas.style.cursor = "grab";

  if (global.ResizeObserver) {
    new ResizeObserver(function () { resize(); }).observe(canvas.parentElement);
  }
}

/* ---------------- 循环 ---------------- */
function loop(ts) {
  if (!running) return;
  if (ts - lastDraw > 26) {
    lastDraw = ts;
    try {
      draw(ts);
    } catch (err) {
      console.error("[universe3]", err);
      /* 一帧画崩了不能就这么停在半成品上（历史上就是这样：光晕叠完、
         暗角还没画，画面永久定格成一片白）。清掉重来并压低曝光。 */
      global.__drawErr = String(err && err.message || err).slice(0, 200);
      try {
        ctx.save();
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#000105";
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      } catch (e2) { /* 连清屏都失败就算了 */ }
      EXP = Math.max(EXP_MIN, EXP * 0.80);
      veilA = Math.min(0.88, veilA + 0.10);
    }
  }
  timer = requestAnimationFrame(loop);
}

/* ---------------- 对外 ---------------- */
function start() {
  if (running) return;
  running = true;
  lastDraw = 0;
  timer = requestAnimationFrame(loop);
}

function pause() {
  running = false;
  if (timer) cancelAnimationFrame(timer);
  timer = 0;
  hideTip();
}

function ensureLayout() {
  const key = ALL.length + "|" + ALL.map(function (x) { return x.id; }).join(",");
  if (key === layoutKey && built) return;
  layoutKey = key;
  const t0 = performance.now();
  built = Atoms2.build(ALL);
  RECS = built.items.map(function (it) { return Atoms2.recOf(it.t); });
  if (global.__UNI_DEBUG) {
    global.__UNI_DEBUG.buildMs = Math.round(performance.now() - t0);
    global.__UNI_DEBUG.edges = built.edges.length;
  }
  nebKey = "";
  buildNebula();
  buildHierIndex();
  sceneKey = "";
  buildScene();
  SXY = null;
}

function show(list) {
  if (!canvas) return;
  const first = !built;
  ensureLayout();
  activeIds = new Set((list || []).map(function (x) { return x.id; }));
  userOv = function (it) {
    return global.__ov ? global.__ov(it) : null;
  };
  buildNebula();
  buildHierIndex();
  buildScene();
  SXY = null;
  if (first) { resetView(); }
  else if (level !== "galaxy") { fitRegion(); project(); }
  else project();
  notifyPath();
  start();
}

function invalidate() {
  layoutKey = "";
  if (canvas) { ensureLayout(); SXY = null; project(); }
}

function focus(title) {
  if (!built) return;
  const i = built.items.findIndex(function (x) { return x.t === title; });
  if (i < 0) return;
  /* 让该点转到正面并靠近 */
  const p3 = built.pos3;
  const cx = BOX.w / 2, cy = BOX.h / 2, cz = BOX.d / 2;
  const x = p3[i * 3] - cx, y = p3[i * 3 + 1] - cy, z = p3[i * 3 + 2] - cz;
  camTarget.yaw = -Math.atan2(x, z);
  camTarget.pitch = Math.atan2(y, Math.hypot(x, z)) * 0.72;
  camTarget.dist = 2600;
  SXY = null;
  hover.i = i; buildLit(i);
}

function init() {
  canvas = document.getElementById("uniCanvas2");
  if (!canvas) return;
  ctx = canvas.getContext("2d", { alpha: false });
  resize();
  bind();
  global.addEventListener("resize", function () { resize(); });
}

/* 三维 ⇄ 二维切换 */
function setDim(v) {
  const next = !!v;
  if (next === dim2) return dim2;
  dim2 = next;
  resetView();
  return dim2;
}

global.Universe2 = {
  init: init,
  show: show,
  pause: pause,
  invalidate: invalidate,
  focus: focus,
  reset: resetView,
  setDim: setDim,
  get dim2() { return dim2; },
  get built() { return built; },
  get view() { return cam; },
  get cam() { return cam; },
  get camTarget() { return camTarget; },
  get sxy() { return SXY; },
  get sz() { return SZ; },
  setAutoSpin: function (v) { autoSpin = !!v; },
  get exposure() { return EXP; },
  set exposure(v) { EXP = Math.max(EXP_MIN, Math.min(1, Number(v) || 1)); expFrames = 0; },
  enterCluster: enterCluster,
  enterSub: enterSub,
  goUp: goUp,
  goRoot: goRoot,
  get level() { return level; },
  /* 当前在星图里真正可见的作品数（供标题副标题用） */
  shownCount: function () { return built ? built.N : 0; },
  get path() { return pathInfo(); },
  get scene() { return scene3; },
  /* 调试/探针：天体在画布上的屏幕坐标（canvas 内部像素，已含 DPR 前的 CSS 尺寸口径） */
  bodyPos: function () {
    return scene3.map(function (o) {
      const p = projXyz(o.x, o.y, o.z);
      return { id: o.id, name: o.name, kind: o.kind, count: o.count, x: p.x, y: p.y, zc: p.zc };
    });
  },
  /* 当前层级聚焦的恒星下标 */
  get members() { const m = memberIdx(); return m ? m.slice() : null; },
  /* 把画布 CSS 坐标下的点转成主 key，便于确认点到了谁 */
  starAt: function (mx, my) {
    const i = hitTest(mx, my);
    return i >= 0 && built ? built.ids[i] : null;
  },
  get DPR() { return DPR; }
};
})(window);
