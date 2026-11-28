import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO = 'lryxFantasy/kanfan-galaxy';
const PROXY = 'http://127.0.0.1:7890';
const AUTH = path.join(os.homedir(), '.dsh', '.dsh-github-connect', 'auth.json');

const msg = process.argv[2] || 'update';

function log(s) { console.log(s); }

if (!fs.existsSync(AUTH)) {
  log('[x] 找不到 GitHub 授权文件：' + AUTH);
  log('    先在 DSH 左下角点 GitHub 按钮登录一次');
  process.exit(1);
}
const token = JSON.parse(fs.readFileSync(AUTH, 'utf8')).token;
if (!token) {
  log('[x] 授权文件里没有 token');
  process.exit(1);
}

const env = { ...process.env, https_proxy: PROXY, http_proxy: PROXY, GIT_TERMINAL_PROMPT: '0' };

function git(args, quiet = false) {
  return execFileSync('git', args, { cwd: ROOT, env, encoding: 'utf8', stdio: quiet ? 'pipe' : 'inherit' });
}

const authUrl = `https://x-access-token:${token}@github.com/${REPO}.git`;
const cleanUrl = `https://github.com/${REPO}.git`;

log('[1/4] 暂存改动');
git(['add', '-A']);

log('[2/4] 提交');
let hasCommit = false;
try {
  git(['commit', '-m', msg]);
  hasCommit = true;
} catch {
  log('      （没有新改动，继续推送已有提交）');
}

log('[3/4] 推送');
let ok = false;
try {
  git(['remote', 'set-url', 'origin', authUrl]);
  git(['-c', 'http.postBuffer=524288000', 'push', 'origin', 'main']);
  ok = true;
} catch (e) {
  log('[x] 推送失败：' + (e.message || e));
}

log('[4/4] 还原 remote 地址（移除令牌）');
try { git(['remote', 'set-url', 'origin', cleanUrl]); } catch {}

if (ok) {
  log('');
  log('[OK] 推送完成' + (hasCommit ? '' : '（无新提交）'));
  log('     仓库 https://github.com/' + REPO);
  log('     站点 https://lryxFantasy.github.io/kanfan-galaxy/  （约 40 秒后生效）');
  process.exit(0);
} else {
  log('');
  log('[x] 推送未完成 —— 检查 127.0.0.1:7890 代理是否在跑');
  process.exit(1);
}
