// 커밋 전 검증 — 빌드 · 린트 · 데이터 · 익명화 · 실제 브라우저 화면을 한 번에 확인한다.
//
//   npm run verify                      전부 실행. 모두 통과하면 도장(.claude/.verify-stamp.json)을 남긴다
//   node scripts/verify.mjs --only 화면   이름에 해당 글자가 든 검사만 (도장은 남기지 않음)
//   node scripts/verify.mjs --stamp-check  커밋 훅용 — stdin 의 파일들이 검증한 내용 그대로인지 확인
//
// 도장 = 검증한 순간의 모든 파일 해시. 한 글자라도 바뀌면 커밋 훅(check-commit-verify.sh)이 막는다.
// 화면 검사는 외부 접속을 글꼴만 빼고 모두 끊는다 — 방문 알림 백엔드가 울리지 않게.
import { spawn, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
const STAMP = '.claude/.verify-stamp.json';
const PAGES = ['index.html', 'resume.html', 'resume-product.html'];
const BINARY = /\.(webp|jpe?g|png|gif|ico|pdf|woff2?|mp4)$/i;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const projectFiles = () => [...new Set(execFileSync('git', ['-c', 'core.quotepath=false', 'ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0'))]
  .filter((f) => f && fs.existsSync(f) && fs.statSync(f).isFile()).sort();
const hashOf = (f) => {
  const data = fs.readFileSync(f);
  return crypto.createHash('sha256').update(BINARY.test(f) ? data : Buffer.from(data.toString('latin1').replace(/\r\n/g, '\n'), 'latin1')).digest('hex').slice(0, 20);
};
const snapshot = () => Object.fromEntries(projectFiles().map((f) => [f, hashOf(f)]));

// ───────────── 커밋 훅용 도장 확인 ─────────────
if (process.argv.includes('--stamp-check')) {
  const wanted = fs.readFileSync(0, 'utf8').split(/\r?\n/).filter(Boolean);
  const stale = wanted.filter((f) => f.startsWith('STALE\t')).map((f) => f.slice(6));
  if (stale.length) {
    console.log(`스테이지한 뒤 다시 고친 파일이 있어, 검증한 내용과 다른 옛 내용이 커밋됩니다: ${stale.join(', ')}\n→ git add 를 다시 하세요.`);
    process.exit(1);
  }
  if (!fs.existsSync(STAMP)) { console.log('검증 기록이 없습니다.'); process.exit(1); }
  const { files } = JSON.parse(fs.readFileSync(STAMP, 'utf8'));
  const now = snapshot();
  const changed = [...new Set([...Object.keys(files), ...Object.keys(now), ...wanted])].filter((f) => files[f] !== now[f]);
  if (changed.length) {
    console.log(`마지막 검증 뒤에 바뀐 파일 ${changed.length}개: ${changed.slice(0, 8).join(', ')}${changed.length > 8 ? ' …' : ''}`);
    process.exit(1);
  }
  process.exit(0);
}

// ───────────── 도구 ─────────────
const run = (command, args, options = {}) => new Promise((resolve) => {
  const child = spawn(command, args, { windowsHide: true, ...options, env: { ...(options.env ?? process.env), PYTHONUTF8: '1' } });
  let out = '';
  child.stdout.on('data', (d) => { out += d; });
  child.stderr.on('data', (d) => { out += d; });
  child.on('error', (e) => resolve({ code: 127, out: String(e.message) }));
  child.on('close', (code) => resolve({ code, out: out.trim() }));
});
const need = async (command, args, options) => {
  const { code, out } = await run(command, args, options);
  if (code !== 0) throw new Error(out.split('\n').slice(-25).join('\n') || `종료 코드 ${code}`);
  return out;
};
const failIf = (problems) => { if (problems.length) throw new Error(problems.slice(0, 20).join('\n')); };

// Windows 의 PATH 에 있는 bash 는 WSL 일 수 있어 git 옆의 Git Bash 를 쓴다
function findBash() {
  if (process.platform !== 'win32') return 'bash';
  const git = execFileSync('where', ['git'], { encoding: 'utf8' }).split(/\r?\n/)[0];
  for (let dir = path.dirname(git); dir !== path.dirname(dir); dir = path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, 'bin', 'bash.exe'))) return path.join(dir, 'bin', 'bash.exe');
  }
  throw new Error('Git Bash 를 찾지 못함');
}
function findChrome() {
  const found = [process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && fs.existsSync(p));
  if (!found) throw new Error('크롬을 찾지 못함 — CHROME_PATH 로 지정하세요');
  return found;
}
const TEMP = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-verify-'));
const DIST = path.join(TEMP, 'dist');

// ───────────── 정적 검사 ─────────────
async function checkContent() {
  const problems = [];
  const { blogData, blogCategories, blogLinks, blogShortNames } = await import(pathToFileURL(path.resolve('src/data/blogData.js')));
  const { codeData } = await import(pathToFileURL(path.resolve('src/data/codeData.js')));
  const placed = blogCategories.flatMap((c) => c.cards);
  placed.filter((id, i) => placed.indexOf(id) !== i).forEach((id) => problems.push(`blogCategories: 두 영역에 들어간 카드 '${id}'`));
  placed.filter((id) => !blogData.some((b) => b.id === id)).forEach((id) => problems.push(`blogCategories: 없는 카드 '${id}'`));
  for (const c of blogCategories) if (!fs.existsSync(`public/images/area-${c.id}.webp`)) problems.push(`영역 도식 없음 'area-${c.id}'`);
  const areaOf = new Map(blogCategories.flatMap((c) => c.cards.map((id) => [id, c.id])));
  const pairs = new Set();
  for (const [a, b, why] of blogLinks) {
    const pair = [a, b].sort().join(' ↔ ');
    if (!areaOf.has(a) || !areaOf.has(b)) problems.push(`blogLinks: 없는 카드 '${pair}'`);
    else if (areaOf.get(a) === areaOf.get(b)) problems.push(`blogLinks: 같은 영역끼리의 연결 '${pair}'`);
    if (pairs.has(pair)) problems.push(`blogLinks: 연결 중복 '${pair}'`);
    if (!why) problems.push(`blogLinks: 이유 없음 '${pair}'`);
    pairs.add(pair);
  }
  for (const c of blogCategories) for (const id of c.cards.slice(0, 3)) if (!blogShortNames[id]) problems.push(`blogShortNames: 대표 카드 이름 없음 '${id}'`);
  const seen = new Set();
  for (const card of blogData) {
    if (seen.has(card.id)) problems.push(`blogData: id 중복 '${card.id}'`);
    seen.add(card.id);
    for (const key of ['id', 'domains', 'tag', 'title', 'problem', 'solution', card.image ? 'image' : 'insight']) if (!card[key]?.length) problems.push(`blogData '${card.id}': ${key} 비어 있음`);
    if (!placed.includes(card.id)) problems.push(`blogData '${card.id}': 어느 영역에도 없음 — blogCategories 에 추가`);
    if (card.image && !fs.existsSync(`public/images/${card.image}.webp`)) problems.push(`blogData '${card.id}': 이미지 없음 '${card.image}'`);
  }
  for (const [key, item] of Object.entries(codeData)) for (const f of ['label', 'lang', 'desc', 'code']) if (!item[f]) problems.push(`codeData '${key}': ${f} 비어 있음`);
  for (const page of PAGES) {
    const html = fs.readFileSync(page, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => problems.push(`${page}: id 중복 '${id}'`));
    for (const [, key] of html.matchAll(/data-code="([^"]+)"/g)) if (!codeData[key]) problems.push(`${page}: codeData 에 없는 '${key}'`);
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(id)) problems.push(`${page}: 갈 곳 없는 링크 '#${id}'`);
    for (const [, url] of html.matchAll(/(?:src|href)="((?!https?:|mailto:|tel:|data:|#)[^"]+)"/g)) {
      const file = url.split(/[?#]/)[0].replace(/^\.?\//, '');
      if (file && !fs.existsSync(file) && !fs.existsSync(`public/${file}`)) problems.push(`${page}: 없는 파일 '${url}'`);
    }
  }
  const css = fs.readFileSync('src/resume.css', 'utf8').replace(/\r\n/g, '\n').trimEnd();
  for (const page of PAGES.slice(1)) if (!fs.readFileSync(page, 'utf8').replace(/\r\n/g, '\n').includes(css)) problems.push(`${page}: src/resume.css 가 반영되지 않음 → npm run resume:css`);
  failIf(problems);
  return `카드 ${blogData.length} · 코드 ${Object.keys(codeData).length} · 페이지 ${PAGES.length}`;
}

async function checkAnonymity() {
  if (!fs.existsSync('.claude/sync/anonymize-map.tsv')) throw new Error('익명화 표(.claude/sync/anonymize-map.tsv)가 없어 확인할 수 없음');
  const files = projectFiles().filter((f) => !BINARY.test(f));
  const scan = (list) => run(findBash(), ['.claude/sync/check-anon.sh', ...list], { env: { ...process.env, CLAUDE_PROJECT_DIR: ROOT.replace(/\\/g, '/') } });
  if ((await scan(files)).code !== 0) {                     // 걸렸을 때만 파일별로 다시 봐서 위치를 알려 준다
    const problems = [];
    const queue = [...files];
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (queue.length) {
        const file = queue.shift();
        const { code, out } = await scan([file]);
        if (code !== 0) problems.push(`${file}\n${out.split('\n').filter((l) => /^\s*(·|\d+:)/.test(l)).slice(0, 6).join('\n')}`);
      }
    }));
    throw new Error(problems.join('\n') || '전체 검사는 걸렸는데 파일별로는 못 찾음 — check-anon.sh 를 직접 실행');
  }
  return `파일 ${files.length}개`;
}

// ───────────── 화면 검사 (헤드리스 크롬) ─────────────
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };

const SITE = '/portfolio/';                                  // GitHub Pages 는 하위 경로에 올라간다 (vite.config.js 의 base)

async function checkScreen() {
  const server = http.createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://x');
    const file = path.join(DIST, decodeURIComponent(pathname.slice(SITE.length)) || 'index.html');
    if (!pathname.startsWith(SITE) || !file.startsWith(DIST) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404).end(); return; }
    response.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' }).end(fs.readFileSync(file));
  });
  await new Promise((r) => { server.listen(0, '127.0.0.1', r); });
  const origin = `http://127.0.0.1:${server.address().port}${SITE.slice(0, -1)}`;
  const profile = path.join(TEMP, 'chrome');
  const chrome = spawn(findChrome(), ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1 , EXCLUDE fonts.googleapis.com , EXCLUDE fonts.gstatic.com', 'about:blank'], { stdio: 'ignore' });
  const closed = new Promise((r) => { chrome.on('exit', r); });
  let browser;
  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    for (let i = 0; i < 100 && !(fs.existsSync(portFile) && fs.readFileSync(portFile, 'utf8').includes('\n')); i++) await wait(100);
    const [port, address] = fs.readFileSync(portFile, 'utf8').trim().split('\n');
    browser = await connect(`ws://127.0.0.1:${port}${address}`);
    const jobs = [
      ...PAGES.flatMap((page) => [[page, 1400, 900], [page, 390, 844]]).map(([page, w, h]) => inspect(browser, origin, page, w, h)),
      ...PAGES.slice(1).map((page) => countPrintedPages(browser, origin, page)),
    ];
    failIf((await Promise.all(jobs)).flat());
    return `페이지 ${PAGES.length}개 × 데스크톱 · 모바일, 이력서 인쇄 1쪽`;
  } finally {
    if (browser) browser.send('Browser.close').catch(() => {});
    await Promise.race([closed, wait(4000)]);
    if (chrome.exitCode === null) chrome.kill();
    server.closeAllConnections();
    server.close();
  }
}

async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = () => reject(new Error('크롬 연결 실패')); });
  const pending = new Map(); const listeners = new Map(); let next = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const { resolve, reject } = pending.get(message.id); pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
    } else listeners.get(message.sessionId)?.(message);
  };
  return {
    listeners,
    send: (method, params = {}, sessionId) => new Promise((resolve, reject) => {
      const id = ++next; pending.set(id, { resolve, reject });
      setTimeout(() => { if (pending.delete(id)) reject(new Error(`${method}: 45초 안에 끝나지 않음`)); }, 45000).unref();
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    }),
  };
}

async function openPage(browser, url, width, height) {
  const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => browser.send(method, params, sessionId);
  const errors = [];
  let loaded; const ready = new Promise((r) => { loaded = r; });
  browser.listeners.set(sessionId, ({ method, params }) => {
    if (method === 'Page.loadEventFired') loaded();
    if (method === 'Runtime.exceptionThrown') errors.push(`스크립트 오류: ${(params.exceptionDetails.exception?.description || params.exceptionDetails.text).split('\n')[0]}`);
    if (method === 'Network.responseReceived' && params.response.status >= 400 && params.response.url.startsWith('http://127.0.0.1')) errors.push(`${params.response.status}: ${new URL(params.response.url).pathname}`);
  });
  await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map((m) => send(m)));
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  await send('Page.navigate', { url });
  await Promise.race([ready, wait(20000).then(() => { errors.push('20초 안에 열리지 않음'); })]);
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
    return result.value;
  };
  return { send, evaluate, errors };
}

// 브라우저 안에서 실행된다
async function measure() {
  const pause = (ms) => new Promise((r) => { setTimeout(r, ms); });
  const problems = [];
  const root = document.documentElement;
  const overflow = (when) => {
    if (root.scrollWidth <= root.clientWidth + 1) return;
    const wide = [...document.body.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > root.clientWidth + 1).pop();
    problems.push(`${when} 가로 넘침 ${root.scrollWidth}px > ${root.clientWidth}px (${wide?.tagName.toLowerCase()}.${wide?.className})`);
  };
  await document.fonts.ready;
  overflow('처음 화면');
  const grid = document.getElementById('blog-grid');
  if (grid) {
    for (let i = 0; i < 40 && !document.querySelector('.blog-card'); i++) { grid.scrollIntoView({ behavior: 'instant' }); await pause(150); }
    // 그래프: 점을 하나씩 눌러 옆 창이 맞게 열리는지
    document.querySelector('#blog-view [data-view="graph"]').click();
    const dots = [...document.querySelectorAll('.graph-node')];
    const panel = document.querySelector('.card-graph-panel');
    if (dots.length !== window.expectedCards) problems.push(`그래프 점 ${dots.length}개 (데이터는 ${window.expectedCards}개)`);
    for (const dot of [...dots, ...document.querySelectorAll('.graph-hub')]) {
      const name = dot.dataset.id || dot.dataset.hub;
      dot.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (panel.hidden || !panel.querySelector('h4')?.textContent) problems.push(`그래프 '${name}' 가 열리지 않음`);
      else if (dot.dataset.id && panel.querySelector('h4').textContent !== dot.getAttribute('aria-label')) problems.push(`그래프 '${name}' 가 다른 카드를 엶`);
      if (panel.scrollWidth > panel.clientWidth + 1) problems.push(`그래프 '${name}' 옆 창이 가로로 넘침`);
      if (root.scrollWidth > root.clientWidth + 1) { overflow(`그래프 '${name}'`); break; }
    }
    panel.querySelector('.graph-close').click();
    if (!panel.hidden) problems.push('그래프 옆 창이 닫히지 않음');
    document.querySelector('#blog-view [data-view="list"]').click();
    const cards = [...document.querySelectorAll('.blog-card')];
    if (cards.length !== window.expectedCards) problems.push(`블로그 카드 ${cards.length}개 (데이터는 ${window.expectedCards}개)`);
    const style = document.createElement('style');
    style.textContent = '*{transition:none!important;animation:none!important}.blog-cat-hidden{display:block!important}';
    document.head.append(style);
    for (const card of cards) {
      card.click();
      const detail = card.querySelector('.blog-card-detail');
      if (!detail || detail.clientHeight < 20) problems.push(`카드 '${card.dataset.id}' 가 펼쳐지지 않음`);
      else if (detail.scrollHeight > detail.clientHeight + 2) problems.push(`카드 '${card.dataset.id}' 아래 ${detail.scrollHeight - detail.clientHeight}px 잘림`);
      if (root.scrollWidth > root.clientWidth + 1) { overflow(`카드 '${card.dataset.id}'`); break; }
      if (card.classList.contains('expanded')) card.click();
    }
  }
  const local = [...document.images].filter((i) => i.src.startsWith(location.origin));
  local.forEach((i) => { i.loading = 'eager'; });
  await Promise.all(local.map((i) => i.decode().catch(() => problems.push(`이미지 깨짐: ${new URL(i.src).pathname}`))));
  overflow('마지막 화면');
  return problems;
}

async function inspect(browser, origin, page, width, height) {
  const label = `${page} (${width}px)`;
  const { blogData } = await import(pathToFileURL(path.resolve('src/data/blogData.js')));
  const tab = await openPage(browser, `${origin}/${page}`, width, height);
  const problems = await tab.evaluate(`window.expectedCards=${blogData.length};(${measure})()`);
  // 카드까지 다 그려진 뒤, 사이트 안쪽 링크를 하나씩 열어 본다
  problems.push(...await tab.evaluate(`Promise.all([...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href.split('#')[0]))]
    .filter((u) => u.startsWith(location.origin)).map(async (u) => ((await fetch(u)).ok ? null : '열리지 않는 링크 ' + new URL(u).pathname))).then((r) => r.filter(Boolean))`));
  return [...new Set([...tab.errors, ...problems])].map((p) => `${label}: ${p}`);
}

async function countPrintedPages(browser, origin, page) {
  const tab = await openPage(browser, `${origin}/${page}`, 1200, 1600);
  await tab.evaluate('document.fonts.ready.then(() => true)');
  const { data } = await tab.send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
  const pages = (Buffer.from(data, 'base64').toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
  return pages === 1 ? [] : [`${page}: 인쇄하면 ${pages}쪽 (한 장이어야 함)`];
}

// ───────────── 실행 ─────────────
const node = process.execPath;
const build = () => need(node, ['node_modules/vite/bin/vite.js', 'build', '--outDir', DIST, '--logLevel', 'warn'], { env: { ...process.env, DEPLOY_TARGET: 'github-pages' } });
let building;
const CHECKS = {
  '빌드': async () => { await (building ??= build()); return 'vite build'; },
  '화면': async () => { await (building ??= build()); return checkScreen(); },
  'CSS 린트': async () => { await need(node, ['node_modules/stylelint/bin/stylelint.mjs', 'src/**/*.css']); return '규칙 위반 없음'; },
  '수치': async () => { await need(node, ['scripts/facts.mjs', 'check']); return 'facts.json 과 페이지 일치'; },
  '콘텐츠': checkContent,
  '도식': async () => (await need(node, ['docs/diagrams/build.mjs', '--check'])).split('\n').pop(),
  '익명화': checkAnonymity,
  '커밋 훅': async () => { const out = await need(process.platform === 'win32' ? 'python' : 'python3', ['.claude/tests/test_commit_hooks.py']); return out.match(/Ran (\d+) tests?/)?.[0].replace(/Ran (\d+) tests?/, '$1개 통과') ?? out; },
  '기존 훅': async () => (await need(findBash(), ['.claude/tests/harness-smoke.sh'])).split('\n').pop(),
};
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
if (only === undefined) { console.log('--only 뒤에 검사 이름을 적으세요'); process.exit(2); }
const chosen = Object.entries(CHECKS).filter(([name]) => !only || name.includes(only));
if (!chosen.length) { console.log(`'${only}' 에 맞는 검사가 없음: ${Object.keys(CHECKS).join(' · ')}`); process.exit(2); }

const before = snapshot();
const started = Date.now();
let failed = 0;
await Promise.all(chosen.map(async ([name, check]) => {
  const from = Date.now();
  const time = () => `${((Date.now() - from) / 1000).toFixed(1)}초`;
  try { console.log(`✅ ${name} — ${await check()} (${time()})`); } catch (error) {
    failed++;
    console.log(`❌ ${name} (${time()})\n${String(error.message).replace(/^/gm, '   ')}`);
  }
}));
try { fs.rmSync(TEMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* 크롬이 늦게 놓은 임시 폴더는 OS 가 정리한다 */ }

console.log(`\n검증: 통과 ${chosen.length - failed} · 실패 ${failed} (${((Date.now() - started) / 1000).toFixed(1)}초)`);
if (failed) process.exit(1);
if (!only) {
  if (JSON.stringify(before) !== JSON.stringify(snapshot())) { console.log('검증하는 동안 파일이 바뀌었습니다 — 다시 실행하세요.'); process.exit(1); }
  fs.writeFileSync(STAMP, JSON.stringify({ at: new Date().toISOString(), files: before }));
  console.log('도장을 남겼습니다 — 이 상태 그대로 커밋할 수 있습니다.');
}
process.exit(0);
