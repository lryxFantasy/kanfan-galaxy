import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(ROOT, '..', '..', 'docs', '看番银河系');
const SITE = path.join(ROOT, 'docs');
const COVER_W = 340;
const COVER_Q = 82;

function log(s) { console.log(s); }

if (!fs.existsSync(SRC)) {
  log('[x] 找不到源目录：' + SRC);
  process.exit(1);
}

let copied = 0;
const ts = Date.now();

// 1. 顶层 markdown
for (const f of fs.readdirSync(SRC)) {
  if (!f.endsWith('.md')) continue;
  fs.copyFileSync(path.join(SRC, f), path.join(ROOT, f));
  copied++;
}

// 2. 站点代码（js / css / html），排除 _bak
const srcUi = path.join(SRC, 'ui');
for (const f of fs.readdirSync(srcUi)) {
  if (f === '_bak' || f === 'covers') continue;
  const sp = path.join(srcUi, f);
  if (!fs.statSync(sp).isFile()) continue;
  fs.copyFileSync(sp, path.join(SITE, f));
  copied++;
}

// 3. covers.js 里的 .png 改写成 .jpg（仓库统一转 JPEG）
const covPath = path.join(SITE, 'covers.js');
let cov = fs.readFileSync(covPath, 'utf8');
cov = cov.replace(/(covers\/[0-9a-f]+)\.png\|/g, '$1.jpg|');
fs.writeFileSync(covPath, cov);

// 4. 封面：源图更新过或仓库缺失时才重新压缩
const srcCov = path.join(srcUi, 'covers');
const dstCov = path.join(SITE, 'covers');
fs.mkdirSync(dstCov, { recursive: true });

let need = [];
for (const f of fs.readdirSync(srcCov)) {
  const sp = path.join(srcCov, f);
  if (!fs.statSync(sp).isFile()) continue;
  const base = path.basename(f, path.extname(f));
  const dp = path.join(dstCov, base + '.jpg');
  if (!fs.existsSync(dp) || fs.statSync(dp).mtimeMs < fs.statSync(sp).mtimeMs) {
    need.push({ sp, dp });
  }
}

log(`[sync] markdown + 站点代码 ${copied} 个；封面待处理 ${need.length} / ${fs.readdirSync(srcCov).length}`);

if (need.length) {
  // 用项目自带的 python（有 Pillow），不依赖 PATH
  const { execFileSync } = await import('child_process');
  const py = path.join(
    process.env.USERPROFILE || '',
    '.dsh', 'dsh-runtimes', 'dsh-primary-runtime', 'dependencies', 'python', 'python.exe'
  );
  const script = path.join(ROOT, '_cover.mjs.py');
  fs.writeFileSync(script, `
import sys, os
from PIL import Image
W, Q = ${COVER_W}, ${COVER_Q}
pairs = sys.argv[1:]
done = 0
for i in range(0, len(pairs), 2):
    sp, dp = pairs[i], pairs[i + 1]
    im = Image.open(sp).convert('RGB')
    w, h = im.size
    if w > W:
        im = im.resize((W, round(h * W / w)), Image.LANCZOS)
    im.save(dp, 'JPEG', quality=Q, optimize=True, progressive=True)
    done += 1
print('compressed', done)
`.trim());
  const args = [script];
  for (const p of need) args.push(p.sp, p.dp);
  try {
    const out = execFileSync(py, args, { encoding: 'utf8' });
    log('[sync] ' + out.trim());
  } finally {
    fs.unlinkSync(script);
  }
}

log('[sync] 完成');
