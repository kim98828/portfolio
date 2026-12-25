// 포트폴리오 도식 생성기 — SVG 를 만들고 public/images/*.webp 로 렌더한다.
// 실행: node docs/diagrams/build.mjs            (전체)
//       node docs/diagrams/build.mjs ndi cell   (이름 일부로 골라서)
// 손으로 그린 SVG(dnable-ndi-sdi)는 그대로 두고 렌더만 한다.
// 글꼴: Noto Sans KR / Malgun Gothic — 렌더하는 PC 의 시스템 글꼴로 래스터화된다.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'docs/diagrams';
// 사실 수치는 src/data/facts.json 이 정본 — 도식에 숫자를 직접 쓰지 않는다
const FACT = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync('src/data/facts.json', 'utf8')).facts).map(([k, v]) => [k, v.value]));
const IMG = 'public/images';
const W = 1408, H = 768;

// [선, 채운 면, 밝은 글자]
const C = {
  cyan: ['#22d3ee', '#0f1a22', '#a5f3fc'],
  amber: ['#fbbf24', '#1d160b', '#fde68a'],
  green: ['#34d399', '#0d1f17', '#bbf7d0'],
  red: ['#f87171', '#1f0f12', '#fecaca'],
  indigo: ['#818cf8', '#15152a', '#c7d2fe'],
  violet: ['#a78bfa', '#17122a', '#ddd6fe'],
  pink: ['#f472b6', '#1f0f1a', '#fbcfe8'],
  gray: ['#3f3f46', '#1a1a25', '#e4e4e7'],
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tw = (t, size) => [...String(t)].reduce((w, ch) =>
  w + (/[ᄀ-￿]/.test(ch) ? size * 0.98 : /[A-Z0-9]/.test(ch) ? size * 0.64 : size * 0.53), 0);

function doc({ title, sub, body, footer }) {
  const markers = Object.entries(C).map(([k, [c]]) =>
    `<marker id="ar-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${k === 'gray' ? '#71717a' : c}"/></marker>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d0d14"/><stop offset="1" stop-color="#101020"/></linearGradient>
<linearGradient id="brand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#06b6d4"/></linearGradient>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#ffffff" stroke-opacity="0.035"/></pattern>
<clipPath id="ball"><circle cx="0" cy="0" r="38"/></clipPath>
${markers}
<style>
text { font-family: 'Noto Sans KR', 'Malgun Gothic', sans-serif; fill: #e4e4e7; }
.h1 { font-size: 40px; font-weight: 800; letter-spacing: -0.5px; }
.sub { font-size: 20px; fill: #a1a1aa; }
.cap { font-size: 13px; font-weight: 700; letter-spacing: 2px; }
.b { font-size: 17px; fill: #c4c4cc; }
.s { font-size: 14px; fill: #8b8b96; }
.mono { font-family: 'Consolas', 'Fira Code', monospace; }
</style>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect width="${W}" height="${H}" fill="url(#grid)"/>
<rect width="${W}" height="4" fill="url(#brand)"/>
<text x="64" y="86" class="h1">${esc(title)}</text>
${sub ? `<text x="64" y="122" class="sub">${esc(sub)}</text>` : ''}
${body}
${footer ? `<g transform="translate(64 676)"><rect width="1280" height="56" rx="12" fill="#12121a" stroke="#27273a"/><rect width="6" height="56" rx="3" fill="url(#brand)"/><text x="28" y="35" class="b" style="fill:#e4e4e7">${esc(footer)}</text></g>` : ''}
</svg>`;
}

// 카드: cap(작은 영문 라벨) · title · lines
function box({ x, y, w, h, c = 'gray', cap, title, lines = [], ts = 20, ls = 15, lh = 23, hl = false, dot = false, center = false }) {
  const [s, f, t] = C[c];
  const plain = c === 'gray';
  let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${plain ? '#1a1a25' : f}" stroke="${plain ? '#27273a' : s}" stroke-opacity="${plain ? 1 : 0.75}" stroke-width="${hl ? 2 : 1}"/>`;
  const ax = center ? x + w / 2 : x + 20;
  const anchor = center ? ' text-anchor="middle"' : '';
  let cy = y;
  if (cap) { cy += 30; o += `<text x="${ax}" y="${cy}" class="cap"${anchor} style="fill:${plain ? '#71717a' : s}">${esc(cap)}</text>`; }
  if (title) {
    cy += cap ? ts + 12 : ts + 14;
    o += `<text x="${ax}" y="${cy}"${anchor} style="font-size:${ts}px;font-weight:700;fill:${plain || !hl ? '#e4e4e7' : t}">${esc(title)}</text>`;
  }
  cy += 8;
  for (const line of lines) {
    cy += lh;
    if (dot) {
      o += `<circle cx="${ax + 5}" cy="${cy - ls * 0.35}" r="3.5" fill="${plain ? '#71717a' : s}"/>`;
      o += `<text x="${ax + 18}" y="${cy}" style="font-size:${ls}px;fill:#c4c4cc">${esc(line)}</text>`;
    } else {
      o += `<text x="${ax}" y="${cy}"${anchor} style="font-size:${ls}px;fill:#a1a1aa">${esc(line)}</text>`;
    }
  }
  return o;
}
const panel = (x, y, w, h, cap, c = 'gray') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#12121a" stroke="#27273a"/>` +
  (cap ? `<text x="${x + 24}" y="${y + 32}" class="cap" style="fill:${c === 'gray' ? '#71717a' : C[c][0]}">${esc(cap)}</text>` : '');
const arrow = (x1, y1, x2, y2, c = 'gray', dash = false) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${c === 'gray' ? '#52525b' : C[c][0]}" stroke-width="2.5"${dash ? ' stroke-dasharray="6 5"' : ''} marker-end="url(#ar-${c})"/>`;
const curve = (d, c = 'gray', dash = false) =>
  `<path d="${d}" fill="none" stroke="${c === 'gray' ? '#52525b' : C[c][0]}" stroke-width="2.5"${dash ? ' stroke-dasharray="6 5"' : ''} marker-end="url(#ar-${c})"/>`;
function chip(x, y, text, c = 'gray', size = 15) {
  const w = Math.round(tw(text, size) + 28);
  const [s, f, t] = C[c];
  return { w, svg: `<rect x="${x}" y="${y}" width="${w}" height="${size + 17}" rx="${(size + 17) / 2}" fill="${c === 'gray' ? '#1a1a25' : f}" stroke="${c === 'gray' ? '#3f3f46' : s}" stroke-opacity="0.8"/><text x="${x + 14}" y="${y + (size + 17) / 2 + size * 0.36}" style="font-size:${size}px;font-weight:600;fill:${c === 'gray' ? '#d4d4d8' : t}">${esc(text)}</text>` };
}
// 한 줄로 칩 나열 (화살표 연결 옵션)
function chipRow(x, y, items, { c = 'gray', size = 15, gap = 12, arrows = false } = {}) {
  let o = '', cx = x;
  items.forEach((it, i) => {
    const [text, col] = Array.isArray(it) ? it : [it, c];
    const ch = chip(cx, y, text, col, size);
    o += ch.svg;
    cx += ch.w;
    if (i < items.length - 1) {
      if (arrows) { o += arrow(cx + 6, y + (size + 17) / 2, cx + gap + 22, y + (size + 17) / 2); cx += gap + 30; } else cx += gap;
    }
  });
  return o;
}
const T = (x, y, text, style = '', cls = '') => `<text x="${x}" y="${y}"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>${esc(text)}</text>`;

// 셀 셰이딩 결과 구
function ball(cx, cy, kind) {
  if (kind === 'fake') return `<g transform="translate(${cx} ${cy})"><circle r="38" fill="#312e81"/><g clip-path="url(#ball)"><circle cx="-14" cy="-14" r="38" fill="#4f46e5"/><circle cx="-22" cy="-22" r="20" fill="#818cf8"/></g><circle r="38" fill="none" stroke="#0a0a0f" stroke-width="2"/></g>`;
  return `<g transform="translate(${cx} ${cy})"><circle r="38" fill="#1e1b4b"/><g clip-path="url(#ball)"><circle cx="-16" cy="-12" r="38" fill="#6366f1"/><circle cx="-24" cy="-20" r="18" fill="#c7d2fe"/><path d="M27 -38 A38 38 0 0 1 38 0 A38 38 0 0 1 21 32 L15 28 A34 34 0 0 0 30 0 A34 34 0 0 0 21 -34z" fill="#22d3ee"/></g><circle r="38" fill="none" stroke="#0a0a0f" stroke-width="2"/></g>`;
}

// 가로 노드 줄 (같은 높이, 화살표 연결)
function flow(x, y, h, nodes, { gap = 36, w } = {}) {
  let o = '', cx = x;
  nodes.forEach((n, i) => {
    const nw = n.w || w;
    o += box({ x: cx, y, w: nw, h, ts: 18, ls: 14, lh: 22, ...n });
    if (i < nodes.length - 1) o += arrow(cx + nw + 4, y + h / 2, cx + nw + gap - 6, y + h / 2, n.ac || 'gray');
    cx += nw + gap;
  });
  return o;
}

// ═════════════════════════ 도식 ═════════════════════════
const D = {};

D['dnable-cell-shading'] = () => doc({
  title: '셀 셰이딩은 어디서 해야 하나',
  sub: '조명 정보가 살아 있을 때 라이트별로 모으고, 셀(명암 계단) 결정은 마지막에 한 번',
  body:
    panel(48, 150, 1312, 164, '일반 POST-PROCESS 머티리얼', 'red') +
    flow(64, 196, 98, [
      { title: '메시 · 머티리얼', lines: ['기본 PBR 그대로'] },
      { title: 'GBuffer', lines: ['툰 정보 없음'] },
      { title: 'PBR 라이팅', lines: ['모든 라이트를 합산'] },
      { title: '화면 색 양자화', lines: ['합쳐진 색만 보인다'], c: 'red', hl: true },
    ], { w: 200, gap: 36 }) +
    arrow(976, 245, 1002, 245) +
    `<rect x="1008" y="196" width="336" height="98" rx="14" fill="#1a1a25" stroke="#27273a"/>` + ball(1058, 245, 'fake') +
    T(1112, 238, '가짜 셀 셰이딩', 'font-size:18px;font-weight:700;fill:#fecaca') + T(1112, 264, '라이트 색·방향 구분 불가', '', 's') +

    panel(48, 330, 1312, 330, '커스텀 엔진 · SUBSTRATE TOON BSDF', 'green') +
    flow(64, 376, 116, [
      { title: 'Toon BSDF 노드', lines: ['Substrate 병렬 타입', '부위 · 하이라이트 · 림 · 그림자'], c: 'green', hl: true },
      { title: 'GBuffer', lines: ['툰 전용 셰이딩 ID', '픽셀당 20바이트로 저장'], c: 'green', hl: true },
      { title: '라이트별 툰 라이팅', lines: ['Key · Fill 따로 누적', 'Key 그림자는 보호'], c: 'green', hl: true },
      { title: '툰 후처리', lines: ['LUT 셀 계단 · 암부 색', 'Scene Tint · 하이라이트/림'], c: 'green', hl: true },
    ], { w: 200, gap: 36 }) +
    arrow(976, 434, 1002, 434) +
    `<rect x="1008" y="376" width="336" height="116" rx="14" fill="#1a1a25" stroke="#27273a"/>` + ball(1058, 434, 'toon') +
    T(1112, 426, '정확한 툰 라이팅', 'font-size:18px;font-weight:700;fill:#bbf7d0') + T(1112, 452, '키 · 림 라이트가 각각 반응', '', 's') +
    box({ x: 64, y: 512, w: 416, h: 132, c: 'indigo', cap: 'KEY 라이트', title: '명암 경계를 만든다', ts: 18, ls: 14, lh: 22, lines: ['정면도 × 그림자 × 광량 충족도', '기준 광량 이상이면 세기·거리와 무관한 경계'] }) +
    box({ x: 496, y: 512, w: 416, h: 132, c: 'cyan', cap: 'FILL 라이트 (보조광)', title: '밝기와 색만 더한다', ts: 18, ls: 14, lh: 22, lines: ['Key가 드리운 그림자 · Key 배면은 못 밝힘', '암부 색조 · 하이라이트 광량에는 반영'] }) +
    box({ x: 928, y: 512, w: 416, h: 132, c: 'violet', cap: 'LUT · 후처리', title: '라이트 합 → 셀 계단', ts: 18, ls: 14, lh: 22, lines: ['그림자 강제(0·0.5·1) · 암부 명도/채도', '환경광 묻어남(Scene Tint) · HDR 부스트'] }),
  footer: '엔진 기본 Toon은 그대로 두고 커스텀 BSDF를 나란히 — 만든 기반은 팀이 이어서 발전시키고, 새 엔진 이식은 내가 맡았다',
});

D['dnable-clearcoat-custom'] = () => {
  const phases = [
    { x: 64, c: 'amber', cap: 'PHASE 1 · 프로토타입', title: 'Clear Coat 채널 하이잭', items: ['기존 셰이딩 채널을 빌려 툰 구현', '기본 셀 셰이딩 · 림라이트', '엔진 소스 학습 병행', '프리컴파일 배포 전략 수립'], result: ['빠른 프로토타입', '빌린 채널 수가 한계'] },
    { x: 504, c: 'indigo', cap: 'PHASE 2 · 커스텀 엔진', title: '엔진 네이티브 Toon 셰이딩', items: ['셰이딩 모델 ID + GBuffer 확장', '반음영 · 섀도우 채널 분리 · 블러', '다중 광원 · GI · Fake GI', '아웃라인 · 림라이트 · 반투명'], result: ['필요한 기능을 엔진에 연결', '실제 송출 테스트 완료'] },
    { x: 944, c: 'green', cap: 'PHASE 3 · UE 5.8 SUBSTRATE', title: 'Substrate 병렬 Toon BSDF', items: ['엔진 기본 Toon은 손대지 않음', '커스텀 BSDF 타입을 나란히 추가', '툰 데이터는 픽셀당 20바이트', '조명 · 후처리가 같은 함수로 읽음'], result: ['엔진 기본 툰과 공존', '만든 기반 위에서 팀이 룩을 개발'] },
  ];
  let body = '';
  for (const p of phases) {
    const [s, f, t] = C[p.c];
    body += `<rect x="${p.x}" y="152" width="400" height="500" rx="18" fill="#12121a" stroke="${s}" stroke-opacity="0.45"/>`;
    body += `<rect x="${p.x}" y="152" width="400" height="6" rx="3" fill="${s}"/>`;
    body += T(p.x + 28, 196, p.cap, `fill:${s}`, 'cap');
    body += T(p.x + 28, 236, p.title, 'font-size:23px;font-weight:800');
    p.items.forEach((it, i) => {
      const yy = 296 + i * 46;
      body += `<circle cx="${p.x + 34}" cy="${yy - 6}" r="4" fill="${s}"/>` + T(p.x + 50, yy, it, 'font-size:17px;fill:#d4d4d8');
    });
    body += `<rect x="${p.x + 20}" y="510" width="360" height="118" rx="12" fill="${f}" stroke="${s}" stroke-opacity="0.6"/>`;
    body += T(p.x + 40, 544, '결과', `fill:${s}`, 'cap');
    body += T(p.x + 40, 578, p.result[0], `font-size:18px;font-weight:700;fill:${t}`);
    body += T(p.x + 40, 606, p.result[1], 'font-size:15px;fill:#a1a1aa');
  }
  body += arrow(470, 402, 498, 402) + arrow(910, 402, 938, 402);
  return doc({ title: 'Clear Coat 하이잭에서 Substrate까지', sub: '같은 툰 룩을 세 번의 구조로 — 빨리 보여주고, 제대로 만들고, 엔진이 바뀌면 섞지 않고 나란히', body, footer: '빌린 채널에서 전용 구조로, 단계마다 이전 구조의 한계를 풀었다' });
};

D['dnable-prebuilt-engine'] = () => doc({
  title: '프리컴파일 엔진 배포',
  sub: '아티스트는 엔진을 빌드하지 않는다 — 개발자가 한 번 빌드하고, 전원은 받기만',
  body:
    panel(48, 150, 1312, 112, '이전 · 전원이 소스 빌드', 'red') +
    chipRow(72, 200, [['엔진 소스 빌드 40분+', 'red'], ['PC마다 환경 차이', 'red'], ['빌드 실패', 'red'], ['아티스트 업무 중단', 'red']], { size: 16, arrows: true, gap: 14 }) +
    panel(48, 278, 1312, 176, '역할별 배포', 'green') +
    flow(72, 322, 108, [
      { cap: 'DEVELOPER', title: '커스텀 엔진 빌드', lines: ['소스에서 한 번'], c: 'indigo' },
      { cap: 'ARTIFACT', title: '프리컴파일 바이너리', lines: ['빌드 산출물만 묶음'], c: 'indigo' },
      { cap: 'STORAGE', title: 'SVN NAS 업로드', lines: ['자동 업로드'], c: 'cyan' },
      { cap: 'ARTIST', title: '원클릭 동기화', lines: ['SyncPrebuiltEngine'], c: 'green', hl: true },
    ], { w: 284, gap: 40 }) +
    panel(48, 470, 640, 190, '엔진 수정 마커 (의무)', 'amber') +
    `<rect x="72" y="514" width="592" height="126" rx="10" fill="#0a0a0f" stroke="#27273a"/>` +
    T(92, 548, '// Custom Engine Start YYYY-MM-DD', 'font-size:16px;fill:#34d399', 'mono') +
    T(92, 578, '    ... 엔진 원본을 바꾼 코드 ...', 'font-size:16px;fill:#a1a1aa', 'mono') +
    T(92, 608, '// Custom Engine End', 'font-size:16px;fill:#34d399', 'mono') +
    arrow(696, 565, 736, 565, 'amber') +
    box({ x: 744, y: 470, w: 600, h: 190, c: 'amber', cap: 'EPIC 업스트림 병합', title: '충돌 지점을 마커로 즉시 파악', ts: 22, ls: 16, lh: 28, lines: ['모든 엔진 수정이 시작·끝 마커로 추적된다', '마커 없는 수정은 저장 시점에 차단'], dot: true }),
  footer: '빌드는 개발자 1회, 배포는 자동, 아티스트는 원클릭 — 환경 차이가 사라진다',
});

D['dnable-ai-automation'] = () => doc({
  title: 'AI 코딩 자동화 — Claude Code를 워크플로우에',
  sub: '3개 레포를 혼자 관리하려면 반복 작업을 극도로 줄여야 했다',
  body:
    box({ x: 64, y: 152, w: 360, h: 500, c: 'red', cap: '이전 · 수동 관리', title: '3개 레포 × 반복 작업', ts: 22 }) +
    chipRow(84, 238, [['Engine', 'gray'], ['Setup', 'gray'], ['Project', 'gray']], { size: 15 }) +
    [ '코딩 규칙', '커밋 컨벤션', '문서 업데이트', '일일보고 작성'].map((t, i) =>
      `<rect x="84" y="${300 + i * 56}" width="320" height="44" rx="10" fill="#1a1a25" stroke="#27273a"/>` + T(104, 328 + i * 56, t, 'font-size:16px;fill:#d4d4d8')).join('') +
    T(84, 560, '레포마다 × 작업마다 반복', 'font-size:15px;fill:#fca5a5') +
    T(84, 588, '→ 컨텍스트 스위칭 과부하', 'font-size:17px;font-weight:700;fill:#fecaca') +
    arrow(432, 402, 466, 402) +
    box({ x: 474, y: 152, w: 400, h: 500, c: 'indigo', cap: '규칙 정의', title: 'CLAUDE.md + 슬래시 커맨드', ts: 22 }) +
    `<rect x="494" y="236" width="360" height="176" rx="10" fill="#0a0a0f" stroke="#27273a"/>` +
    T(514, 268, 'CLAUDE.md', 'font-size:16px;font-weight:700;fill:#c7d2fe', 'mono') +
    T(514, 302, '· 레포별 코딩 규칙', 'font-size:15px;fill:#a1a1aa') +
    T(514, 330, '· 커밋 컨벤션 · 엔진 마커 규칙', 'font-size:15px;fill:#a1a1aa') +
    T(514, 358, '· 문서 위치 · 금지 사항', 'font-size:15px;fill:#a1a1aa') +
    T(514, 392, '각 레포에 하나씩', 'font-size:13px;fill:#71717a') +
    T(494, 450, `${FACT.harness_commands}개 커맨드`, 'font-size:17px;font-weight:700;fill:#c7d2fe') +
    chipRow(494, 470, [['/engine-modify', 'indigo'], ['/done', 'indigo']], { size: 15 }) +
    chipRow(494, 516, [['/commit', 'gray'], ['/build', 'gray'], ['/update-docs', 'gray']], { size: 15 }) +
    T(494, 590, '반복 워크플로우를 명령 하나로', 'font-size:15px;fill:#a1a1aa') +
    arrow(882, 402, 916, 402) +
    box({ x: 924, y: 152, w: 420, h: 500, c: 'green', cap: '원커맨드 워크플로우', title: '명령 하나 = 절차 전체', ts: 22 }) +
    T(944, 258, '/engine-modify', 'font-size:17px;font-weight:700;fill:#bbf7d0', 'mono') +
    chipRow(944, 274, [['마커 삽입', 'green'], ['문서 갱신 보장', 'green']], { size: 15, arrows: true, gap: 8 }) +
    T(944, 368, '/done — 하루 마무리', 'font-size:17px;font-weight:700;fill:#bbf7d0', 'mono') +
    chipRow(944, 384, [['문서 정리', 'green'], ['전체 커밋', 'green']], { size: 15, arrows: true, gap: 8 }) +
    chipRow(944, 432, [['Notion 일일보고', 'green']], { size: 15 }) +
    `<rect x="944" y="512" width="380" height="116" rx="12" fill="#0a1a12" stroke="#34d399" stroke-opacity="0.5"/>` +
    T(964, 546, '결과', 'fill:#34d399', 'cap') +
    T(964, 580, '1인 · 3개 레포 · 200커밋', 'font-size:19px;font-weight:800;fill:#bbf7d0') +
    T(964, 608, '일관된 품질 + 자동 문서화 + 자동 보고', 'font-size:15px;fill:#a1a1aa'),
  footer: '반복은 커맨드가, 판단은 사람이 — 규칙은 문서가 아니라 실행되는 절차로',
});

D['org-process-codification'] = () => {
  const cols = [
    { c: 'cyan', cap: '1 · OBSERVE', title: '실제로 어떻게 일하나', lines: ['구두 · 채팅으로 도는 흐름', '누가 누구에게 넘기나', '어디서 멈추고 새나'] },
    { c: 'indigo', cap: '2 · DECOMPOSE', title: '최소 단위로 분해', lines: [] },
    { c: 'violet', cap: '3 · NORMALIZE', title: '정규화 모델', lines: [] },
    { c: 'green', cap: '4 · SYSTEM', title: '시스템이 운영', lines: ['상태 머신', '검증 게이트', '위반 추적 · 리더보드', '무인 스케줄러'] },
  ];
  let body = '';
  cols.forEach((col, i) => {
    const x = 64 + i * 328;
    body += box({ x, y: 152, w: 296, h: 344, c: col.c, cap: col.cap, title: col.title, ts: 21, ls: 16, lh: 34, lines: col.lines, dot: true });
    if (i < 3) body += arrow(x + 300, 324, x + 324, 324, col.c);
  });
  // 2: 분해 칩
  const units = ['요청', '작업 시작', '제출', '컨펌', '리테이크', '위반'];
  units.forEach((u, i) => { body += chip(412 + (i % 2) * 124, 236 + Math.floor(i / 2) * 50, u, 'indigo', 15).svg; });
  body += T(412, 410, '+ 역할 간 핸드오프', 'font-size:15px;fill:#a1a1aa') + T(412, 436, '+ 상태 전이', 'font-size:15px;fill:#a1a1aa');
  // 3: 정규화 모델
  ['순수 리스트', '작업목록', '위반목록'].forEach((m, i) => {
    const yy = 236 + i * 76;
    body += `<rect x="740" y="${yy}" width="256" height="48" rx="10" fill="#1a1a25" stroke="#a78bfa" stroke-opacity="0.6"/>` + T(760, yy + 30, m, 'font-size:16px;font-weight:600;fill:#ddd6fe');
    if (i < 2) body += T(860, yy + 66, '↕', 'font-size:18px;fill:#a78bfa');
  });
  body += box({ x: 64, y: 516, w: 624, h: 136, c: 'red', cap: '사람이 조율하는 팀', title: '누락 · 중복 · 병목', ts: 20, ls: 15, lines: ['담당자가 떠나면 지식도 같이 사라진다'] });
  body += box({ x: 720, y: 516, w: 624, h: 136, c: 'green', cap: '시스템이 운영하는 팀', title: '무인 · 감사 가능 · 이식 가능', ts: 20, ls: 15, lines: ['게이트가 품질을 강제하고 모든 진행이 기록된다'] });
  return doc({ title: '도구가 아니라 프로세스', sub: '팀이 실제로 일하는 방식을 분해해 코드로 옮긴다', body, footer: 'Notion · Google · n8n · API는 교체 가능한 표면 — 이식되는 건 분해하고 코드화하는 능력' });
};

D['xroom-viewport-compositing'] = () => doc({
  title: 'Viewport 오버로드 실시간 컴포지팅',
  sub: '미디어를 3D 평면에 입히지 않고, 평면이 있을 자리에 2D로 직접 그린다',
  body:
    panel(48, 150, 1312, 170, '기존 · 3D PLANE 매핑', 'red') +
    flow(64, 196, 104, [
      { title: '원본 4K 미디어', lines: ['텍스처'] },
      { title: '리샘플링', lines: ['필터링 · 스케일링'] },
      { title: '3D Plane 메시', lines: ['머티리얼로 매핑'] },
      { title: '3D 렌더', lines: ['셰이더 · 라이팅 경유'] },
      { title: '화질 저하', lines: ['해상도에 의존'], c: 'red', hl: true },
    ], { w: 236, gap: 28 }) +
    panel(48, 336, 1312, 324, '해결 · 2D DIRECT DRAW', 'green') +
    `<rect x="64" y="382" width="300" height="260" rx="14" fill="#1a1a25" stroke="#27273a"/>` +
    T(84, 414, 'Viewport 오버로드', 'font-size:18px;font-weight:700') + T(84, 438, '레이어별 분리 렌더링', '', 's') +
    [['전경 (FG)', 'amber'], ['3D 씬 (중경)', 'indigo'], ['후경 (BG)', 'cyan']].map(([t, c], i) =>
      `<rect x="${84 + i * 10}" y="${460 + i * 52}" width="${240 - i * 20}" height="42" rx="8" fill="${C[c][1]}" stroke="${C[c][0]}" stroke-opacity="0.8"/>` + T(100 + i * 10, 487 + i * 52, t, `font-size:15px;font-weight:600;fill:${C[c][2]}`)).join('') +
    arrow(370, 512, 412, 512, 'green') +
    flow(420, 446, 132, [
      { title: '화면 좌표 계산', lines: ['Plane이 놓일 자리를', '2D 화면 좌표로'], c: 'green' },
      { title: '2D 직접 드로잉', lines: ['원본 텍스처를', '1:1 픽셀로'], c: 'green' },
      { title: '원본 화질 유지', lines: ['리샘플링 없음', '3D 렌더 비용 제거'], c: 'green', hl: true },
    ], { w: 276, gap: 36 }) +
    T(420, 618, '→ 이후 다른 프로젝트의 후경 렌더링과 스튜디오 맵 확장으로 그대로 이어졌다', 'font-size:15px;fill:#a1a1aa'),
  footer: '3D를 거치지 않으면 리샘플링도 없다 — 레이어는 나누고, 미디어는 픽셀 그대로',
});

D['xroom-multi-protocol'] = () => {
  const outs = [
    { c: 'amber', k: 'SDI', t: '본방송 송출', p: '하드웨어 출력 · Genlock 동기화 · 방송 규격' },
    { c: 'cyan', k: 'NDI', t: 'LAN 모니터링', p: '소프트웨어 · 자동 디스커버리 · 멀티 소스' },
    { c: 'violet', k: 'SRT', t: '원격 인터넷 송출', p: '패킷 손실 복구 · 불안정한 구간 대응' },
    { c: 'pink', k: 'WebRTC', t: '브라우저 실시간 접근', p: '초저지연 · 설치 없이 바로' },
    { c: 'green', k: 'OSC', t: '장비 제어 통합', p: '카메라 · 조명 · 모캡에 명령 전달' },
  ];
  let body = '';
  body += box({ x: 64, y: 152, w: 300, h: 500, c: 'gray', cap: 'FOUNDATION', title: 'XR 스튜디오 실무', ts: 21 });
  ['카메라 트래킹', '타임코드 동기화', '멀티 채널 송출 운용'].forEach((t, i) => {
    body += `<rect x="84" y="${244 + i * 120}" width="260" height="88" rx="12" fill="#12121a" stroke="#27273a"/>` + T(104, 284 + i * 120, t, 'font-size:17px;font-weight:700') + T(104, 310 + i * 120, ['가상·실사 합성 환경', '모든 장비를 한 시계로', '여러 출력을 동시에'][i], '', 's');
  });
  body += arrow(372, 402, 420, 402);
  body += box({ x: 428, y: 296, w: 300, h: 212, c: 'indigo', cap: 'CORE', title: '통합 방송 엔진', ts: 24, ls: 15, lh: 26, lines: ['출력마다 특성에 맞게', '지연 · 대역폭 · 동기화로 라우팅'], hl: true });
  outs.forEach((o, i) => {
    const y = 152 + i * 102;
    const [s, f, t] = C[o.c];
    body += curve(`M728 402 C780 402 760 ${y + 44} 812 ${y + 44}`, o.c);
    body += `<rect x="820" y="${y}" width="524" height="88" rx="14" fill="${f}" stroke="${s}" stroke-opacity="0.7"/>`;
    body += `<rect x="840" y="${y + 20}" width="96" height="48" rx="10" fill="#0a0a0f" stroke="${s}"/>` + `<text x="888" y="${y + 51}" text-anchor="middle" style="font-size:17px;font-weight:800;fill:${s}">${o.k}</text>`;
    body += T(956, y + 40, o.t, `font-size:18px;font-weight:700;fill:${t}`) + T(956, y + 66, o.p, '', 's');
  });
  return doc({ title: '멀티 프로토콜 방송 아키텍처', sub: '최종 출력을 여러 포맷으로 동시에 — XR 프로덕션 · 버추얼 아이돌 프로젝트 공통', body, footer: '모든 출력에 같은 기준을 쓰지 않는다 — 용도마다 지연·대역폭·동기화 트레이드오프를 고른다' });
};

D['problem-solving-map'] = () => {
  const tiles = [
    { c: 'indigo', cap: 'RENDERING · NPR', items: [['기본 셰이딩으로는 툰 불가', '엔진 Toon 셰이딩 → Substrate BSDF'], ['업그레이드 뒤 셀 셰이딩 꺼짐', '엔진 툰과 나란한 별도 BSDF'], ['렌즈마다 달라지는 아웃라인', '같은 구도면 같은 두께']] },
    { c: 'amber', cap: 'BROADCAST', items: [['NDI 송출 중 GPU→CPU 스톨', '비동기 이중 버퍼 1080p60'], ['누르면 곧 송출되는 사고', 'PVW 경유 원웨이 스위칭'], ['카메라 30대 모니터링', '단일 NDI 모자이크']] },
    { c: 'cyan', cap: 'COMPOSITING · CAMERA', items: [['3D 평면 매핑 화질 저하', 'Viewport 오버로드 2D 드로잉'], ['크로마키 + Save/Load 크래시', '합성 상태 관리 분리'], ['컷 직후 첫 프레임 튐', '카메라 계산 뒤에 캡처']] },
    { c: 'pink', cap: 'MOTION CAPTURE', items: [['5인 본 매핑을 손으로 반복', '리타겟 원클릭 자동화'], ['10개 LiveLink 동시 운용', '5인 라이브 아키텍처'], ['모캡 까치발', '펠비스 대신 메시 보정']] },
    { c: 'green', cap: 'PIPELINE · AUTOMATION', items: [['구두·채팅 의존 업무', '상태 머신 + 검증 게이트'], ['방치되는 SOP 위반', '해결까지 자동 판정'], ['수 GB 렌더 전송', '작업자 ↔ 렌더 PC 직통 허브']] },
    { c: 'violet', cap: 'ENGINE · DEVOPS', items: [['아티스트 엔진 빌드 40분', '프리컴파일 원클릭 배포'], ['100GB 엔진 배포', '셰이더만 바뀌면 셰이더만'], ['엔진 메이저 업그레이드', 'graft 3-way 머지로 2주']] },
  ];
  let body = '';
  tiles.forEach((tl, i) => {
    const x = 64 + (i % 3) * 432, y = 150 + Math.floor(i / 3) * 256;
    const [s, f, t] = C[tl.c];
    body += `<rect x="${x}" y="${y}" width="408" height="240" rx="16" fill="#12121a" stroke="${s}" stroke-opacity="0.4"/><rect x="${x}" y="${y}" width="6" height="240" rx="3" fill="${s}"/>`;
    body += T(x + 26, y + 34, tl.cap, `fill:${s}`, 'cap');
    tl.items.forEach(([p, sol], j) => {
      const yy = y + 76 + j * 58;
      body += T(x + 26, yy, p, 'font-size:14px;fill:#8b8b96');
      body += T(x + 26, yy + 24, '→ ' + sol, `font-size:16px;font-weight:700;fill:${t}`);
    });
  });
  return doc({ title: '문제 해결 지도', sub: '버추얼 아이돌 프로젝트 · XR 프로덕션 — 영역별 대표 문제와 해결', body, footer: '영역마다 같은 질문 — 증상이 아니라 구조에서 원인을 찾는다' });
};

D['about-growth-map'] = () => {
  // 혼자 만들던 일이 팀으로 넘어가고, 역할이 매니징 · 시스템화 · 보고로 옮겨 온 흐름
  const Y = 214, H2 = 400, P = '#818cf8', G = '#34d399';
  const head = (x, w, n, cap, name, c) => T(x + 24, Y + 38, `${n} · ${cap}`, `font-size:17px;font-weight:700;fill:${C[c][0]}`) + t(x + 24, Y + 80, name, 30, '#fff', 800);
  const card = (x, w, c, hl) => `<rect x="${x}" y="${Y}" width="${w}" height="${H2}" rx="18" fill="${C[c][1]}" stroke="${C[c][0]}" stroke-width="${hl ? 2.5 : 1.5}" stroke-opacity="0.8"/>`;
  const row = (x, y, w, name, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="80" rx="12" fill="#14141d" stroke="${C[c][0]}" stroke-opacity="0.55"/>` + t(x + 18, y + 34, name, 21, '#fff', 700) + t(x + 18, y + 61, sub, 16, '#c4c4cc');
  let b = t(64, 182, '이전 회사', 18, '#a1a1aa', 700) + t(382, 182, '지금 회사', 18, '#a1a1aa', 700)
    + '<path d="M156 176H350M474 176H1344" stroke="#3f3f46" stroke-width="1.5"/>';
  b += card(64, 286, 'cyan') + head(64, 286, 1, 'XROOM', '1인 개발', 'cyan') + person(300, Y + 62, '#22d3ee', 1.1);
  [['연구개발 계획부터', '전 시스템 구축'], [`커밋 ${FACT.xroom_commits}+`, 'Steam 2년 운영'], ['CES · 에디슨 수상', '해외 방송국 납품']].forEach(([a, d], i) => { b += row(80, Y + 112 + i * 92, 254, a, d, 'cyan'); });
  b += card(382, 270, 'indigo') + head(382, 270, 2, 'BEGRITZ', '1인 개발', 'indigo') + person(602, Y + 62, P, 1.1);
  [['툰 셰이딩', '엔진 소스 직접 수정'], ['라이브 방송', `파일럿 ${FACT.pilot_runs}회 · 라이브 ${FACT.live_runs}회`], ['파이프라인 · 인프라', '제작 자동화 기반']].forEach(([a, d], i) => { b += row(398, Y + 112 + i * 92, 238, a, d, 'indigo'); });
  b += card(700, 270, 'green') + head(700, 270, 3, '위임', '팀에 인계', 'green') + person(902, Y + 62, G, 0.95) + person(938, Y + 62, G, 0.95);
  [['툰 셰이딩', '팀원이 이어서 개발'], ['라이브 방송', '시스템으로 정리해 인계']].forEach(([a, d], i) => { b += row(716, Y + 112 + i * 92, 238, a, d, 'green') + arrow(640, Y + 152 + i * 92, 710, Y + 152 + i * 92, 'green'); });
  b += t(835, Y + 336, '직접 만든 기반 위에서', 18, C.green[2], 600, 'middle') + t(835, Y + 362, '팀이 이어서 발전', 18, C.green[2], 600, 'middle');
  b += card(1018, 326, 'amber', true) + head(1018, 326, 4, '현재', '제작실 개발팀장', 'amber');
  [['매니징', '업무 배분 · 검토 · 결정'], ['시스템화', '반복 업무를 도구와 규칙으로'], ['보고 문서', '비개발자도 읽는 도식']].forEach(([a, d], i) => { b += row(1034, Y + 112 + i * 92, 294, a, d, 'amber'); });
  b += arrow(352, Y + 62, 378, Y + 62, 'indigo') + arrow(974, Y + 200, 1012, Y + 200, 'amber');
  return doc({ title: '성장 경로', sub: '혼자 만들던 일을 팀이 이어 가게 하고, 그 위에서 전체를 관리한다', body: b, footer: '엔진 버전 이식과 파이프라인은 지금도 직접 개발한다' });
};

D['xroom-arch2'] = () => {
  let body = '';
  body += T(64, 214, '입력', 'font-size:18px;font-weight:700;fill:#71717a');
  [['카메라 트래킹', '실사 카메라 위치·렌즈'], ['LiveLink 모캡', '배우 동작 실시간'], ['미디어 소스', '영상 · 이미지 · 문서']].forEach(([t, l], i) => {
    body += box({ x: 160 + i * 324, y: 152, w: 300, h: 100, c: 'cyan', title: t, lines: [l], ts: 19, ls: 14 });
    body += arrow(310 + i * 324, 256, 310 + i * 324, 296, 'cyan');
  });
  body += `<rect x="160" y="300" width="948" height="216" rx="18" fill="#15152a" stroke="#818cf8" stroke-opacity="0.7" stroke-width="2"/>`;
  body += T(184, 332, 'CORE', 'fill:#818cf8', 'cap') + T(184, 370, '통합 방송 엔진', 'font-size:26px;font-weight:800');
  body += T(184, 398, '씬 상태 · 합성 · 카메라를 한 곳에서 관리', '', 's');
  body += chipRow(184, 430, [['Save/Load', 'indigo'], ['Composure 크로마키', 'indigo'], ['멀티카메라', 'indigo'], ['LookDev', 'indigo']], { size: 16, gap: 14 });
  body += T(64, 604, '출력', 'font-size:18px;font-weight:700;fill:#71717a');
  [['SDI', 'BlackMagic'], ['NDI', 'NDI IO'], ['Pixel Streaming', '브라우저'], ['FFmpeg', '녹화'], ['OSC', '장비 제어']].forEach(([t, l], i) => {
    const x = 160 + i * 194;
    body += box({ x, y: 556, w: 174, h: 96, c: 'amber', title: t, lines: [l], ts: 18, ls: 14, center: true });
    body += arrow(x + 87, 520, x + 87, 550, 'amber');
  });
  body += T(1140, 182, '확장 모듈', 'font-size:15px;font-weight:700;fill:#a78bfa');
  [['PPT 시퀀서', '3D 안의 프레젠테이션'], ['MediaPlane', '라이브 미디어 평면'], ['멀티플레이어', 'Command 패턴 동기화']].forEach(([t, l], i) => {
    const y = 200 + i * 150;
    body += box({ x: 1140, y, w: 204, h: 112, c: 'violet', title: t, lines: [l], ts: 18, ls: 13 });
    body += `<path d="M1108 ${Math.min(Math.max(y + 66, 330), 490)} H1136" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 4"/>`;
  });
  return doc({ title: 'XR 프로덕션 — 모듈 아키텍처', sub: '입력 → 코어 → 출력, 기능은 확장 모듈로 붙인다', body, footer: '입력과 출력은 표준 프로토콜로, 기능은 확장 모듈로 — 코어는 작게 유지한다' });
};

D['xroom-ai-webrtc'] = () => {
  let body = '';
  // 핵심 데이터 흐름: 영상 → 캔버스 → 3D 텍스처
  body += panel(64, 152, 634, 120, '3D 공간 안의 화상 통화', 'cyan');
  body += chipRow(88, 206, [['WebRTC 영상', 'cyan'], ['Canvas', 'cyan'], ['Three.js 텍스처', 'cyan']], { size: 16, arrows: true, gap: 14 });
  body += box({ x: 64, y: 292, w: 260, h: 150, c: 'cyan', cap: 'CLIENT', title: '3D 웹 클라이언트', lines: ['브라우저 3D 공간', '참가자 영상 = 3D 텍스처'], ts: 20, ls: 14 });
  body += arrow(330, 367, 410, 367, 'cyan') + T(338, 354, 'WebRTC', 'font-size:13px;fill:#22d3ee', 'mono');
  body += box({ x: 418, y: 292, w: 280, h: 150, c: 'violet', cap: 'SERVER', title: '실시간 협업 서버', lines: ['룸 · 시그널링', '채팅 · 리액션'], ts: 20, ls: 14 });
  body += curve('M704 367 C740 367 740 362 774 362', 'pink');
  body += panel(64, 462, 634, 110, '주요 기능', 'gray');
  body += `<rect x="782" y="152" width="562" height="420" rx="18" fill="#12121a" stroke="#f472b6" stroke-opacity="0.5"/>` + T(806, 186, 'AI SERVICE LAYER', 'fill:#f472b6', 'cap');
  body += box({ x: 806, y: 206, w: 514, h: 168, c: 'pink', title: 'OpenAI API', ts: 20 });
  body += chipRow(826, 266, [['GPT', 'pink'], ['Embeddings', 'pink'], ['Moderation', 'pink'], ['TTS', 'pink']], { size: 15 });
  body += T(826, 340, '대화 · 검색 · 필터링 · 음성', '', 's');
  body += box({ x: 806, y: 390, w: 514, h: 162, c: 'pink', title: 'MediaPipe', ts: 20 });
  body += chipRow(826, 450, [['Pose', 'pink'], ['Face landmark', 'pink'], ['Segmentation', 'pink']], { size: 15 });
  body += T(826, 520, '웹캠만으로 동작 · 얼굴 · 배경 분리', '', 's');
  body += chipRow(88, 512, [['다자간 통신', 'gray'], ['화면 공유', 'gray'], ['화면 녹화', 'gray'], ['모션 캡처', 'gray'], ['캐릭터 이식', 'gray']], { size: 15, gap: 10 });
  return doc({ title: 'AI + WebRTC 실시간 3D 웨비나', sub: '3D 공간 안의 화상 회의 — 브라우저 클라이언트 ↔ 실시간 서버 ↔ AI 서비스', body, footer: '프레임워크 경계를 넘는 데이터 흐름(WebRTC → Canvas → 3D 텍스처)을 이해하는 것이 핵심' });
};

D['bci-process'] = () => {
  const nodes = [
    { c: 'cyan', cap: 'INPUT', t: 'EEG 헤드셋', l: ['원시 뇌파 신호'] },
    { c: 'indigo', cap: 'PROCESS', t: 'OpenViBE', l: ['대역 필터 (α · β · θ)', '집중도 · 이완도 추출'] },
    { c: 'violet', cap: 'TRANSPORT', t: 'OSC 전송', l: ['특징값만 보낸다', '저지연 · 범용'] },
    { c: 'pink', cap: 'ENGINE', t: 'UE5 OSC 수신', l: ['실시간 변수로 매핑'] },
    { c: 'green', cap: 'OUTPUT', t: '인터랙션', l: ['라이팅 · 파티클', '오브젝트 트리거'] },
  ];
  let body = `<path d="M40 245 ${Array.from({ length: 44 }, (_, i) => `Q${60 + i * 30} ${i % 2 ? 215 : 275} ${75 + i * 30} 245`).join(' ')}" fill="none" stroke="#6366f1" stroke-opacity="0.25" stroke-width="2"/>`;
  nodes.forEach((n, i) => {
    const x = 64 + i * 262;
    body += box({ x, y: 156, w: 232, h: 178, c: n.c, cap: n.cap, title: n.t, lines: n.l, ts: 21, ls: 15, lh: 26, hl: i === 4 });
    if (i < 4) body += arrow(x + 236, 245, x + 258, 245, nodes[i + 1].c);
  });
  // OSC 주소 → 엔진 반응
  body += panel(64, 356, 1280, 160, 'OSC 주소 → 엔진 반응', 'violet');
  [['/brain/focus', '환경 라이팅 변화'], ['/brain/relax', '파티클 밀도 제어'], ['/brain/trigger', '오브젝트 인터랙션']].forEach(([a, r], i) => {
    const x = 88 + i * 420;
    body += `<rect x="${x}" y="404" width="392" height="88" rx="12" fill="#0a0a0f" stroke="#27273a"/>`;
    body += T(x + 20, 440, a, 'font-size:17px;font-weight:700;fill:#ddd6fe', 'mono') + T(x + 20, 470, '→ ' + r, 'font-size:16px;fill:#bbf7d0');
  });
  body += box({ x: 64, y: 536, w: 1280, h: 120, c: 'gray', cap: '설계 판단', title: '원본 뇌파 대신 전처리된 특징값을 OSC로', ts: 20, ls: 15, lines: ['안정성과 반응 속도가 모두 좋아지고, 엔진은 집중도 · 이완도 같은 의미 있는 값만 받는다'] });
  return doc({ title: 'Brain-Wave × Unreal', sub: 'EEG 신호를 실시간 UE5 인터랙션으로', body, footer: 'EEG SDK와 엔진 사이에 직접 경로가 없을 때 — OSC를 범용 미들웨어로' });
};

// 실제 대시보드 화면을 익명화해 다시 그린 UI 목업 (원본 캡처에 실명·핸들·브라우저 탭 노출 → 교체)
D['dnable-dashboard'] = () => {
  let body = '';
  // 창 프레임
  body += `<rect x="48" y="148" width="1312" height="604" rx="16" fill="#0a0a0f" stroke="#27273a"/>`;
  body += `<rect x="48" y="148" width="1312" height="56" rx="16" fill="#12121a"/><rect x="48" y="188" width="1312" height="16" fill="#12121a"/>`;
  body += `<path d="M76 164 l14 10 l-14 10z M100 164 l-14 10 l14 10z" fill="#818cf8"/>` + T(112, 184, 'Studio Pipeline', 'font-size:19px;font-weight:800;fill:#c7d2fe');
  body += chip(820, 160, '개발자', 'indigo', 13).svg;
  let bx = 920;
  [['Admin', 'amber'], ['Refresh', 'gray'], ['Check Updates', 'violet'], ['Docs', 'gray']].forEach(([t, c]) => { const ch = chip(bx, 160, t, c, 13); body += ch.svg; bx += ch.w + 10; });
  // 브랜치 흐름
  body += T(72, 236, 'BRANCH FLOW', 'fill:#71717a', 'cap');
  body += `<rect x="72" y="248" width="1264" height="52" rx="10" fill="#12121a" stroke="#27273a"/>`;
  body += T(92, 280, 'Release', 'font-size:15px;font-weight:700') + chip(160, 258, 'v0.0.1', 'green', 15).svg + T(258, 280, '→', 'font-size:16px;fill:#71717a') + T(286, 280, 'v0.0.2', 'font-size:15px;font-weight:700;fill:#fbbf24') + T(352, 280, 'no new commits', 'font-size:13px;fill:#52525b', 'mono');
  const branches = [['MAIN', 'main', '#a78bfa', 0, 'Current'], ['DEV', 'dev', '#34d399', 16, 'synced'], ['FEATURES', 'feature/toon', '#60a5fa', 40, 'synced'], ['', 'feature/broadcast', '#60a5fa', 40, 'synced']];
  body += `<path d="M84 314 V500" stroke="#3f3f46" stroke-width="2"/>`;
  branches.forEach(([grp, name, col, ind, tag], i) => {
    const y = 316 + i * 48;
    if (grp) body += T(96 + ind, y + 4, grp, 'font-size:11px;fill:#52525b', 'cap');
    body += `<path d="M84 ${y + 26} H${100 + ind}" stroke="${col}" stroke-width="2"/>`;
    body += `<rect x="${100 + ind}" y="${y + 8}" width="${1236 - ind}" height="36" rx="8" fill="#12121a" stroke="#27273a"/>`;
    body += `<circle cx="${118 + ind}" cy="${y + 26}" r="6" fill="${col}"/>` + T(132 + ind, y + 32, name, 'font-size:15px;font-weight:700');
    body += T(290 + ind, y + 31, '4f163ade8', 'font-size:12px;fill:#71717a', 'mono') + T(380 + ind, y + 31, '[렌더링] GBuffer 툰 채널 + RT Shadow 채널 분리', 'font-size:13px;fill:#8b8b96');
    body += chip(1240, y + 12, tag, tag === 'Current' ? 'indigo' : 'green', 12).svg;
  });
  // 파이프라인 단계
  body += T(72, 532, 'PIPELINE STEPS', 'fill:#71717a', 'cap');
  [['01', 'Sync Vanilla', 'Epic 업스트림 받기'], ['02', 'Build Vanilla', '원본 엔진 빌드'], ['03', 'Update Custom', '원본 → 커스텀 머지'], ['04', 'Build Custom', '커스텀 엔진 빌드'], ['09', 'Push Engine', '저장소에 푸시'], ['ue', 'Upload Build', 'SVN 업로드']].forEach(([n, t, d], i) => {
    const x = 72 + i * 212;
    body += `<rect x="${x}" y="544" width="200" height="64" rx="10" fill="#12121a" stroke="#27273a"/>` + T(x + 14, 582, n, 'font-size:14px;font-weight:700;fill:#818cf8', 'mono') + T(x + 46, 572, t, 'font-size:14px;font-weight:700') + T(x + 46, 594, d, 'font-size:12px;fill:#71717a');
  });
  // 에셋 감사
  body += T(72, 640, 'ASSET AUDIT', 'fill:#71717a', 'cap') + chip(1240, 622, 'Run Audit', 'gray', 12).svg;
  [['10,024', 'ASSETS', '#e4e4e7'], ['4,475', 'VIOLATIONS', '#fbbf24'], ['2,680', 'PREFIX', '#fbbf24'], ['1,662', 'SUFFIX', '#fbbf24'], ['133', 'FOLDER', '#fbbf24']].forEach(([v, k, col], i) => {
    const x = 72 + i * 254;
    body += `<rect x="${x}" y="654" width="240" height="78" rx="10" fill="#12121a" stroke="#27273a"/>` + T(x + 20, 694, v, `font-size:26px;font-weight:800;fill:${col}`, 'mono') + T(x + 20, 718, k, 'font-size:11px;fill:#71717a', 'cap');
  });
  return doc({ title: 'Studio Pipeline 대시보드', sub: 'Gitflow 시각화 · 엔진 빌드 단계 · 에셋 감사를 한 화면에', body });
};

D['dnable-debug-ui'] = () => {
  let body = '';
  // ① 불러오기
  body += panel(64, 150, 632, 250, '① 데이터 불러오기', 'cyan');
  [['카메라 세팅 불러오기', 'Import Camera Settings'], ['샷 구성 불러오기', 'Import Shot Composition'], ['컷 시퀀스 불러오기', 'Import Cut Sequence']].forEach(([t, e], i) => {
    const y = 196 + i * 64;
    body += `<rect x="88" y="${y}" width="584" height="52" rx="10" fill="#0f1a22" stroke="#22d3ee" stroke-opacity="0.6"/>` + T(108, y + 24, t, 'font-size:16px;font-weight:700;fill:#a5f3fc') + T(108, y + 43, e, 'font-size:12px;fill:#71717a');
    body += `<rect x="600" y="${y + 12}" width="56" height="28" rx="6" fill="#164e63"/>` + T(611, y + 31, '실행', 'font-size:13px;font-weight:700;fill:#a5f3fc');
  });
  // ② 데이터 확인 + Help
  body += panel(712, 150, 632, 250, '② 불러온 데이터 확인', 'indigo');
  [['Tracking', '카메라 85mm · f/1.8 · 프러스텀'], ['Shot Composition', '스토리보드 기준 샷 배치']].forEach(([t, d], i) => {
    const y = 196 + i * 96;
    body += `<rect x="736" y="${y}" width="584" height="80" rx="10" fill="#15152a" stroke="#818cf8" stroke-opacity="0.5"/>` + T(756, y + 32, t, 'font-size:16px;font-weight:700;fill:#c7d2fe') + T(756, y + 58, d, 'font-size:14px;fill:#a1a1aa');
    body += chip(1240, y + 24, 'Help', 'amber', 13).svg;
  });
  // ③ 미리보기
  body += panel(64, 416, 632, 244, '③ 시각적 미리보기', 'violet');
  body += `<rect x="88" y="462" width="284" height="174" rx="10" fill="#0a0a0f" stroke="#27273a"/>`;
  body += `<circle cx="300" cy="520" r="16" fill="#fbbf24" fill-opacity="0.25" stroke="#fbbf24" stroke-width="2"/><circle cx="300" cy="520" r="5" fill="#fbbf24"/><path d="M130 600 L292 524" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4"/><rect x="114" y="592" width="30" height="20" rx="4" fill="#a78bfa"/>` + T(108, 628, '룩앳 타깃 하이라이트', 'font-size:13px;fill:#ddd6fe');
  body += `<rect x="388" y="462" width="284" height="174" rx="10" fill="#0a0a0f" stroke="#27273a"/>`;
  body += `<path d="M420 590 L640 486 L640 600 z" fill="#a78bfa" fill-opacity="0.12" stroke="#a78bfa" stroke-width="1.5"/><rect x="408" y="580" width="26" height="20" rx="4" fill="#a78bfa"/>` + T(408, 628, '카메라 프러스텀 시각화', 'font-size:13px;fill:#ddd6fe');
  // ④ 워크플로우
  body += panel(712, 416, 632, 244, '④ 워크플로우 관리', 'green');
  body += chipRow(736, 476, [['Import', 'green'], ['Compose', 'green'], ['Review', 'green'], ['Final', 'green']], { size: 16, arrows: true, gap: 10 });
  body += box({ x: 736, y: 532, w: 584, h: 104, c: 'amber', cap: 'HELP → 매뉴얼', title: '막히면 단계별 매뉴얼로 바로 이동', ts: 17, ls: 14, lines: ['버튼마다 해당 단계 문서가 연결된다'] });
  return doc({ title: '맞춤형 에디터 UI', sub: '카메라 · 샷 · 컷 세팅을 버튼 하나로 — 처음 쓰는 사람도 같은 결과', body, footer: '복잡한 세팅을 버튼으로 감싸고, 결과는 눈으로 확인하게 한다' });
};

// ── 라이브 시스템 ──
D['live-system-map'] = () => {
  let b = '';
  b += T(64, 166, '입력', '', 'cap') + T(440, 166, '엔진 · 서버', '', 'cap') + T(1040, 166, '방송', '', 'cap');
  b += box({ x: 64, y: 182, w: 290, h: 104, c: 'violet', title: '출연자 5인', ts: 22, ls: 17, lines: ['바디 + 얼굴 모션캡처'] });
  b += box({ x: 64, y: 306, w: 290, h: 104, c: 'amber', title: '오퍼레이터', ts: 22, ls: 17, lines: ['물리 버튼 플러그인'] });
  b += box({ x: 64, y: 430, w: 290, h: 104, c: 'pink', title: 'PD · 진행자', ts: 22, ls: 17, lines: ['스마트폰'] });
  b += panel(440, 182, 520, 228);
  b += box({ x: 460, y: 202, w: 220, h: 188, c: 'cyan', title: '프리뷰 PC', ts: 22, ls: 17, lh: 28, dot: true, lines: ['카메라 30대 모자이크', '고정 · 추적 · 가상', '확인 후 전환'] });
  b += box({ x: 740, y: 202, w: 200, h: 188, c: 'indigo', hl: true, title: '송출 PC', ts: 22, ls: 17, lh: 28, dot: true, lines: ['4K 단일 출력', '의상 · 연출', '모캡 미니게임'] });
  b += arrow(684, 296, 732, 296, 'cyan') + T(688, 280, '60Hz', 'font-size:15px;font-weight:700;fill:#a5f3fc');
  b += box({ x: 440, y: 430, w: 520, h: 104, c: 'pink', title: '실시간 오버레이 서버', ts: 22, ls: 17, lines: ['자막 · 점수판 · 티커 · 반응 댓글'] });
  b += arrow(360, 234, 432, 234, 'violet') + arrow(360, 358, 432, 358, 'amber') + T(374, 344, 'OSC', 'font-size:15px;font-weight:700;fill:#fde68a') + arrow(360, 482, 432, 482, 'pink');
  b += box({ x: 1040, y: 182, w: 304, h: 160, c: 'gray', title: '방송 화면 합성', ts: 22, ls: 17, lh: 28, lines: ['4K 영상 + 오버레이', 'OBS 송출'] });
  b += arrow(966, 262, 1032, 262, 'indigo') + curve('M966 482 C1010 482 996 316 1032 316', 'pink');
  b += arrow(1192, 348, 1192, 386, 'green');
  b += box({ x: 1040, y: 394, w: 304, h: 140, c: 'green', hl: true, title: 'BEGRITZ 라이브', ts: 24, ls: 18, lh: 30, lines: ['버추얼 남자 아이돌', '유튜브 생방송'] });
  b += T(64, 584, '방송 사고를 막는 장치', 'fill:#34d399', 'cap');
  b += chipRow(64, 602, [['방송 전 자동 점검', 'green'], ['모캡이 끊기면 캐릭터 숨김', 'green'], ['프리뷰를 거쳐야만 송출', 'green'], ['오타 방지 확정 전송', 'green']], { size: 18, gap: 14 });
  return doc({ title: '라이브 방송 구성', sub: '버추얼 남자 아이돌 BEGRITZ의 유튜브 라이브를 위해 직접 설계 · 개발', body: b, footer: `파일럿 ${FACT.pilot_runs}회, 라이브 ${FACT.live_runs}회를 직접 진행한 뒤 시스템으로 정리해 팀에 맡겼다` });
};

D['live-role-split'] = () => {
  let b = '';
  b += panel(64, 156, 420, 490, '전 — 한 PC 가 모두 담당', 'red');
  b += box({ x: 94, y: 210, w: 360, h: 96, c: 'red', center: true, title: '엔진 PC 1대', ts: 24, ls: 17, lines: ['여러 채널 동시 출력'] });
  ['채널 1', '채널 2', '채널 3', '채널 4'].forEach((t, i) => { const x = 94 + i * 92; b += arrow(x + 42, 312, x + 42, 384, 'red') + box({ x, y: 392, w: 84, h: 60, center: true, title: t, ts: 17 }); });
  b += T(274, 540, '1080p × 4', 'font-size:34px;font-weight:800;fill:#fecaca;text-anchor:middle');
  b += panel(524, 156, 820, 490, '후 — PC 마다 역할 하나', 'green');
  b += box({ x: 794, y: 206, w: 280, h: 76, c: 'amber', center: true, title: '물리 버튼', ts: 22 });
  b += curve('M860 288 C860 330 720 310 720 350', 'amber') + curve('M1008 288 C1008 330 1150 310 1150 350', 'amber');
  b += T(934, 326, '같은 명령을 동시에', 'font-size:18px;font-weight:600;fill:#fde68a;text-anchor:middle');
  b += box({ x: 560, y: 358, w: 300, h: 130, c: 'cyan', title: '프리뷰 PC', ts: 24, ls: 18, lh: 28, dot: true, lines: ['멀티뷰', '카메라 조작'] });
  b += box({ x: 1010, y: 358, w: 300, h: 130, c: 'indigo', hl: true, title: '송출 PC', ts: 24, ls: 18, lh: 28, dot: true, lines: ['4K 단일 출력', '전환 결과만 송출'] });
  b += arrow(866, 424, 1000, 424, 'cyan') + T(934, 410, '카메라 60Hz', 'font-size:17px;font-weight:700;fill:#a5f3fc;text-anchor:middle');
  b += box({ x: 560, y: 520, w: 750, h: 100, title: '추적 카메라는 좌표가 아니라 "구도 입력값"을 보낸다', ts: 20, ls: 17, lines: ['좌표는 다음 틱에 다시 계산돼 사라진다'] });
  return doc({ title: '채널을 늘리는 대신 역할을 나누다', sub: '4채널 동시 출력 → 4K 단일 송출', body: b, footer: '두 PC 가 같은 명령을 받아 같은 상태가 되므로, 컷 순간 화면이 어긋나지 않는다' });
};

D['live-handover'] = () => {
  let b = T(64, 170, '넘기기 전에 바꾼 것', '', 'cap');
  b += flow(64, 186, 124, [
    { c: 'cyan', title: '플러그인 분리', ts: 22, ls: 17, lines: ['직접 의존 103곳을 인터페이스로'] },
    { c: 'indigo', title: '문서 두 갈래', ts: 22, ls: 17, lines: ['설계 이유 / 현재 구성'] },
    { c: 'green', title: '자동 점검', ts: 22, ls: 17, lines: ['기억 대신 검사로'] },
  ], { w: 396, gap: 46 });
  b += T(64, 384, '넘긴 순서', '', 'cap');
  b += flow(64, 404, 210, [
    { c: 'indigo', title: `파일럿 ${FACT.pilot_runs}회`, ts: 34, ls: 20, lh: 34, lines: ['직접 만들고 직접 진행'] },
    { c: 'indigo', title: `라이브 ${FACT.live_runs}회`, ts: 34, ls: 20, lh: 34, lines: ['BEGRITZ 유튜브 라이브'] },
    { c: 'green', title: '팀에 위임', ts: 34, ls: 20, lh: 34, lines: ['팀이 이어서 확장'] },
  ], { w: 396, gap: 46 });
  return doc({ title: '혼자 만든 라이브 시스템을 팀의 것으로', sub: '직접 개발 → 인계 → 팀이 이어서 확장', body: b, footer: '코드를 먼저 떼어 내고, 직접 진행한 방송을 시스템으로 정리한 뒤 넘겼다' });
};

D['live-overlay'] = () => {
  let b = '';
  b += `<rect x="64" y="160" width="250" height="480" rx="34" fill="#12121a" stroke="#f472b6" stroke-width="2"/><rect x="150" y="176" width="78" height="8" rx="4" fill="#3f3f46"/>`;
  b += T(189, 222, '폰 컨트롤', 'font-size:20px;font-weight:700;text-anchor:middle');
  [['자막', 'cyan'], ['점수판', 'amber'], ['티커', 'green'], ['반응 댓글', 'violet']].forEach(([t, c], i) => { b += box({ x: 86, y: 246 + i * 70, w: 206, h: 56, c, center: true, title: t, ts: 19 }); });
  b += `<rect x="86" y="540" width="206" height="60" rx="14" fill="#be185d"/>` + T(189, 577, '전송', 'font-size:22px;font-weight:800;fill:#fff;text-anchor:middle');
  b += arrow(322, 400, 402, 400, 'pink') + T(362, 384, '변경', 'font-size:17px;fill:#fbcfe8;text-anchor:middle');
  b += box({ x: 412, y: 310, w: 230, h: 180, c: 'pink', hl: true, center: true, title: '상태 서버', ts: 24, ls: 18, lh: 30, lines: ['보관만 한다', '외부 패키지 0개'] });
  b += arrow(650, 400, 730, 400, 'pink') + T(690, 384, '즉시', 'font-size:17px;fill:#fbcfe8;text-anchor:middle');
  b += `<rect x="742" y="196" width="602" height="400" rx="16" fill="#0a0a0f" stroke="#52525b" stroke-width="2"/>` + T(1043, 184, '방송 화면 (브라우저 소스 1개)', 'font-size:18px;font-weight:600;fill:#a1a1aa;text-anchor:middle');
  for (let i = 0; i < 5; i++) { const x = 850 + i * 96; b += `<circle cx="${x}" cy="360" r="24" fill="#27273a"/><path d="M${x - 38} 470 Q${x - 38} 394 ${x} 394 Q${x + 38} 394 ${x + 38} 470z" fill="#27273a"/>`; }
  b += box({ x: 762, y: 214, w: 150, h: 58, c: 'amber', center: true, title: '3 : 2', ts: 22 });
  b += T(1010, 250, 'ㅋㅋㅋㅋ', 'font-size:26px;font-weight:800;fill:#ddd6fe') + T(1180, 296, '888888', 'font-size:22px;font-weight:800;fill:#ddd6fe');
  b += box({ x: 852, y: 484, w: 382, h: 50, c: 'cyan', center: true, title: '오늘의 게스트를 소개합니다', ts: 19 });
  b += `<rect x="744" y="552" width="598" height="40" fill="#0d1f17"/>` + T(770, 579, '매주 수요일 밤 8시 라이브', 'font-size:18px;font-weight:600;fill:#bbf7d0');
  return doc({ title: '스마트폰으로 바꾸는 생방송 자막', sub: '방송 PC 를 만지지 않고 폰에서 바로', body: b, footer: '기본값은 "전송을 눌러야 반영" — 오타가 그대로 생방송에 나가지 않게' });
};

D['live-tracking-guard'] = () => {
  let b = '';
  const man = (x, y, c, extra = '') => `<g transform="translate(${x} ${y})" fill="${c}"><circle r="22" cy="-62"/><rect x="-20" y="-34" width="40" height="66" rx="12"/>${extra || '<rect x="-38" y="-32" width="14" height="56" rx="7"/><rect x="24" y="-32" width="14" height="56" rx="7"/>'}<rect x="-18" y="30" width="15" height="62" rx="7"/><rect x="3" y="30" width="15" height="62" rx="7"/></g>`;
  const col = [[64, 'green', '정상', '그대로 표시'], [394, 'red', '모캡 끊김', '여러 본이 동시에 초기값'], [724, 'amber', '자동 숨김', 'T포즈 노출 차단'], [1054, 'green', '복구', '잠시 확인 후 다시 표시']];
  col.forEach(([x, c, t, d], i) => {
    b += box({ x, y: 160, w: 290, h: 360, c, hl: i === 2, center: true, title: t, ts: 26 }) + T(x + 145, 492, d, 'font-size:18px;fill:#c4c4cc;text-anchor:middle');
    if (i < 3) b += arrow(x + 294, 340, x + 326, 340, 'gray');
  });
  b += man(209, 350, '#34d399') + man(539, 350, '#f87171', '<rect x="-78" y="-32" width="156" height="15" rx="7"/>') + man(1199, 350, '#34d399');
  b += `<g opacity="0.9"><rect x="809" y="270" width="120" height="170" rx="14" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="8 7"/></g>` + T(869, 364, '숨김', 'font-size:24px;font-weight:800;fill:#fde68a;text-anchor:middle');
  b += chipRow(64, 566, [['0.15초마다 확인', 'cyan'], ['운영자 강제 표시 가능', 'indigo'], ['미니게임도 끊긴 동안 목숨 유지', 'violet']], { size: 20, gap: 16 });
  return doc({ title: '모캡이 끊겨도 방송 사고가 되지 않게', sub: '바디 트래킹 유실 감시', body: b, footer: '라이브에서는 틀린 그림보다 없는 그림이 낫다' });
};

// ═════════════════════════ 매니징 · 영역별 · 대표 카드 ═════════════════════════
const t=(x,y,s,size,fill='#e4e4e7',w=500,a='start')=>T(x,y,s,`font-size:${size}px;font-weight:${w};fill:${fill};text-anchor:${a}`);
const person=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${c}" stroke-width="3.5"><circle r="11" cy="-14"/><path d="M-20 20a20 20 0 0 1 40 0z"/></g>`;
const pc=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3.5"><rect x="-24" y="-20" width="48" height="32" rx="4"/><path d="M-12 21h24M0 12v9"/></g>`;
const file=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3.5"><path d="M-16 -22h22l10 10v34h-32zM-8 0h16M-8 9h16"/></g>`;
const store=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3.5"><rect x="-18" y="-24" width="36" height="46" rx="5"/><path d="M-9 -12h18M-9 0h18M-9 11h6"/></g>`;
D['lead-workflow']=()=>{const N=[['요청 접수','무엇이 필요한지 확인','gray'],['기존 문서 찾기','AI가 관련 문서부터','cyan'],['심층 분석','문서와 코드를 함께','indigo'],['구현','분석한 내용대로','indigo'],['기술 문서 작성','AI가 읽을 기록','cyan'],['도식화 · 공유','비개발자의 언어로','green']];
const w=184,g=35.2,X=i=>64+i*(w+g);let b='';N.forEach(([n,d,c],i)=>{const x=X(i);b+=box({x,y:140,w,h:176,c,hl:i===4||i===5})+t(x+w/2,182,i+1,22,i?C[c][0]:'#a1a1aa',800,'middle')+t(x+w/2,234,n,25,'#fff',800,'middle')+t(x+w/2,274,d,18,'#c4c4cc',500,'middle')+(i<5?arrow(x+w+4,228,x+w+g-6,228,c):'')});
const a=X(4)+w/2,z=X(1)+w/2;b+=`<path d="M${a} 322V368H${z}V332" fill="none" stroke="#22d3ee" stroke-width="3" stroke-dasharray="8 7"/><path d="M${z-9} 336L${z} 320L${z+9} 336z" fill="#22d3ee"/><rect x="${(a+z)/2-190}" y="348" width="380" height="40" rx="20" fill="#0f0f17"/>`+t((a+z)/2,376,'다음 작업에서 AI가 다시 찾아 읽는다',21,'#a5f3fc',700,'middle');
[['AI가 읽는 기술 문서','cyan',file,['구조와 수정한 이유를 자세히 남긴다','사람이 잘 읽지 않는 긴 문서도 AI는 읽는다','다음 분석은 이 문서에서 시작한다']],['비개발자가 읽는 도식','green',person,['기술 용어를 알아들을 수 있는 말로 바꾼다','흐름과 전후 차이를 그림으로 보여 준다','완성한 도식을 팀에 공유한다']]].forEach(([n,c,ic,L],i)=>{const x=64+i*652;b+=box({x,y:414,w:628,h:264,c})+ic(x+52,468,C[c][0],1.1)+t(x+92,478,n,29,'#fff',800);L.forEach((l,j)=>{b+=`<circle cx="${x+40}" cy="${535+j*48}" r="6" fill="${C[c][0]}"/>`+t(x+60,543+j*48,l,23,'#d4d4d8')})});
return doc({title:'업무 방식',sub:'기존 문서에서 시작해, AI용 기록과 사람용 도식으로 끝난다',body:`<g transform="translate(0 28)">${b}</g>`})};
D['lead-control-map']=()=>{const A=[
['그래픽스 · 엔진','UE 5.8 이식 · 툰 셰이딩'],['라이브 방송','4K 송출 · 원격 제어','팀에 인계'],['시네마틱','렌더 전송 · 자동 검증'],
['모션캡처','5인 동시 · 끊김 자동 감시'],['제작 파이프라인','요청 → 검사 → 컨펌 한 줄로'],['프론트엔드','제작 대시보드 · 런처'],
['인프라','사내 서버 · DB 단계 이전'],['데브옵스','자동 배포 · AI 가드레일'],['보안','역할별 권한 · 안전한 계정 등록']];
let b='';A.forEach(([n,s,tag],i)=>{const x=64+(i%3)*434,y=160+Math.floor(i/3)*166,c=tag?'green':'indigo';b+=box({x,y,w:412,h:148,c})+t(x+26,y+66,n,32,'#fff',800)+t(x+26,y+108,s,22,'#c4c4cc');if(tag){const w=chip(0,0,tag,c,17).w;b+=chip(x+412-w-16,y+16,tag,c,17).svg}});
return doc({title:'담당 기술 영역',sub:'그래픽스 TD로 시작해 직접 설계하고 개발해 온 범위',body:b,footer:'영역별 문제와 결정은 Technical 항목에 정리'})};
D['lead-decision-page']=()=>{const arrow0=()=>'';let b=panel(64,150,900,508)+t(92,198,'의상 시안, 어떻게 고를까?',27,'#fff',800);b+=chip(840,172,'가상 예시','gray',16).svg;
const O=[['한 화면에서 비교','green',[file,file,person],'나란히 보고 선택','한 번에 결정','시안이 다 모여야 함',1],['3D로 입혀 보기','green',[file,pc,person],'움직임까지 확인','실제 모습 확인','준비 시간 필요'],['담당자가 고르기','amber',[file,arrow0,person],'바로 제작 시작','가장 빠름','의견을 못 모음']];
O.forEach(([n,c,ic,after,plus,minus,rec],i)=>{const x=88+i*288,col=C[c][0];b+=`<rect x="${x}" y="222" width="272" height="412" rx="14" fill="#1a1a25" stroke="${rec?'#818cf8':'#3f3f46'}" stroke-width="${rec?3:1.5}"/>`+t(x+20,260,n,20,'#fff',700);
if(rec)b+=chip(x+190,274,'추천','indigo',15).svg;
ic.forEach((f,j)=>{b+=f(x+48+j*88,342,'#a5b4fc')});if(i!==2)b+=arrow(x+78,342,x+104,342,'indigo')+arrow(x+166,342,x+192,342,'indigo');else b+=arrow(x+80,342,x+190,342,'indigo');
b+=`<rect x="${x+16}" y="392" width="92" height="104" rx="10" fill="#27272f"/><rect x="${x+138}" y="392" width="118" height="104" rx="10" fill="${C[c][1]}" stroke="${col}"/>`+t(x+62,418,'지금',15,'#a1a1aa',600,'middle')+t(x+62,460,'채팅으로',16,'#e4e4e7',600,'middle')+arrow(x+111,444,x+134,444)+t(x+197,418,'고르면',15,C[c][2],600,'middle');
const w=after.split(' '),h=Math.ceil(w.length/2);b+=t(x+197,452,w.slice(0,h).join(' '),16,'#fff',700,'middle')+t(x+197,475,w.slice(h).join(' '),16,'#fff',700,'middle')+t(x+20,546,'✓',20,'#34d399',800)+t(x+46,546,plus,17,'#d4d4d8')+t(x+20,590,'!',20,'#f87171',800)+t(x+46,590,minus,17,'#d4d4d8')});
[['1','질문은 한 문장','기술 용어 없이'],['2','선택지는 그림으로','차이가 한눈에'],['3','고른 뒤를 보여 준다','지금 → 고르면'],['4','감수할 점도 함께','추천은 하되 숨기지 않는다'],['5','고른 결과는 바로 복사','논의 메모까지 한 번에']].forEach(([n,a,d],i)=>{const y=160+i*100;b+=`<circle cx="1008" cy="${y+36}" r="20" fill="#6366f1"/>`+t(1008,y+43,n,20,'#fff',800,'middle')+t(1044,y+32,a,22,'#fff',700)+t(1044,y+60,d,17,'#a1a1aa')});
return doc({title:'의사결정 화면',sub:'선택지와 결과를 그림으로 비교하는 회의 자료',body:b,footer:'선택지마다 결과, 장점, 감수할 점을 같은 형식으로 비교한다'})};
D['lead-handover-areas']=()=>{const cols=[['직접 개발','indigo'],['넘길 수 있게 정리','cyan'],['팀이 이어서 개발','green']];let b='';cols.forEach(([n,c],i)=>{b+=t(64+i*440+200,178,n,24,C[c][0],800,'middle')});
[['툰 셰이딩',[['엔진 툰 셰이딩','모델 등록부터 조명까지'],['엔진 구조 · 문서','이식은 계속 직접'],['룩 개발','보조광 · 셀 표현 발전']]],['라이브 방송',[['방송 시스템','4K 송출 · 카메라 · 원격 제어'],['독립 플러그인','게임 코드 의존 103곳 분리'],['방송 기능 확장','파일럿 '+FACT.pilot_runs+' · 라이브 '+FACT.live_runs+'회 뒤 위임']]]].forEach(([n,R],r)=>{const y=204+r*234;b+=chip(64,y,n,'gray',19).svg;R.forEach(([a,d],i)=>{const x=64+i*440;b+=box({x,y:y+48,w:400,h:150,c:cols[i][1],hl:i===2})+t(x+200,y+114,a,29,'#fff',800,'middle')+t(x+200,y+156,d,21,'#c4c4cc',500,'middle')+(i<2?arrow(x+405,y+123,x+433,y+123,cols[i+1][1]):'')})});
return doc({title:'인계한 영역',sub:'혼자 만든 것을 팀이 이어서 발전시키도록 넘긴 과정',body:b})};
D['lead-delegate-thinking']=()=>{let b=person(140,330,'#818cf8',2.2)+t(140,412,'팀장',24,'#fff',800,'middle')+t(140,444,'검토 · 결정',18,'#a1a1aa',500,'middle')+arrow(220,340,288,340,'indigo');b+=panel(300,150,700,508,'인계 문서 한 장','indigo');
[['확정된 결정','다시 논의하지 않을 것','green'],['버린 대안과 이유','같은 고민을 두 번 하지 않게','amber'],['막힌 점','모르는 것은 모른다고 적는다','red'],['다음 작업과 완료 기준','어디까지 하면 끝인지','cyan']].forEach(([a,d,c],i)=>{const y=200+i*112;b+=box({x:324,y,w:652,h:98,c})+t(352,y+42,a,26,'#fff',800)+t(352,y+74,d,19,'#c4c4cc')});
b+=arrow(1006,260,1080,260,'green')+arrow(1006,400,1080,400,'green')+arrow(1006,550,1080,550,'amber');
b+=person(1130,254,'#34d399',1.5)+t(1180,254,'팀원',24,'#fff',800)+t(1180,282,'이어서 개발',18,'#a1a1aa')+file(1130,400,'#34d399')+t(1180,396,'AI 에이전트',24,'#fff',800)+t(1180,424,'문서 보고 재개',18,'#a1a1aa')+person(1130,546,'#fbbf24',1.5)+t(1180,546,'나중의 나',24,'#fff',800)+t(1180,574,'설명 없이 복귀',18,'#a1a1aa');
return doc({title:'인계 문서 구성',sub:'결론과 함께 검토 과정도 남겨, 이어받은 사람이 바로 시작한다',body:b,footer:'인계 문서는 저장소에 두고, 검토 기록은 지우지 않고 쌓는다'})};

// ── 대표 카드: 전 → 후 비교 한 장 ──
// nodes: [제목, 설명] · 마지막 칸이 결과
const wrap = (s, size, max) => { const out = ['']; for (const w of s.split(' ')) { const n = out.length - 1; const next = out[n] ? `${out[n]} ${w}` : w; if (out[n] && tw(next, size) > max) out.push(w); else out[n] = next; } return out; };
const strip = (y, cap, c, nodes) => {
  const gap = 44, w = (1280 - gap * (nodes.length - 1)) / nodes.length;
  return T(64, y + 18, cap, `font-size:21px;font-weight:800;fill:${C[c][0]}`) + nodes.map(([a, d], i) => {
    const x = 64 + i * (w + gap), last = i === nodes.length - 1;
    const lines = wrap(a, 31, w - 30), sub = wrap(d, 23, w - 30);
    let ty = y + 34 + (184 - lines.length * 38 - sub.length * 30) / 2 + 29;
    let o = box({ x, y: y + 34, w, h: 184, c: last ? c : 'gray', hl: last });
    for (const l of lines) { o += t(x + w / 2, ty, l, 31, last ? C[c][2] : '#fff', 800, 'middle'); ty += 38; }
    ty += 2;
    for (const l of sub) { o += t(x + w / 2, ty, l, 23, '#c4c4cc', 500, 'middle'); ty += 30; }
    return o + (last ? '' : arrow(x + w + 6, y + 126, x + w + gap - 8, y + 126, c));
  }).join('');
};
const compare = (id, title, before, after, footer) => { D[id] = () => doc({ title, body: `<g transform="translate(0 -6)">${strip(134, '전', 'red', before)}${strip(396, '후', 'green', after)}</g>`, footer }); };

compare('card-toon-buffer', '그림자를 부위별로 켜고 끈다', [['기본 버퍼', '그림자가 한 덩어리'], ['머리카락 그림자', '얼굴에 그대로 떨어짐'], ['아티스트가 조절 못 함', '매번 프로그래머 필요']], [['버퍼 3장으로 분리', '그림자 · 셰이딩 · 확장'], ['얼굴 · 몸 · 머리', '각각 독립 채널'], ['아티스트가 직접 조절', '부위별로 켜고 끄기']], '셰이더 코드가 아니라 데이터를 담는 구조에서 풀었다');
compare('card-engine-port', '패치를 다시 붙이지 않고, 역사를 이어 붙인다', [['패치 459개 추출', '5.7 이식 방식'], ['새 엔진에 재적용', '파일이 옮겨지면 자리 잃음'], ['충돌 50개 파일', '3개는 다시 구현']], [['원본 역사에 연결', '5.8 이식 방식'], ['정식 병합', '옮겨진 파일도 추적'], ['충돌 44개 파일', '이유를 적고 직접 결정']], '업그레이드하기 쉬운 형태로 유지하는 것도 설계다');
compare('card-substrate', '엔진 기본 툰과 우리 툰이 함께 산다', [['같은 번호 13 사용', '우리 툰과 새 엔진 툰'], ['엔진이 자리 선점', '업그레이드 첫 실행'], ['셀 셰이딩 꺼짐', '전혀 다른 그림']], [['기본 툰은 그대로', '번호 13 보존'], ['우리 툰은 별도 BSDF', '재질 번역부터 조명까지'], ['둘 다 동작', '픽셀당 20바이트 저장']], '하드코딩된 숫자는 전부 이름으로 바꿨다');
compare('card-bp-translator', '노드 2만 개를 C++로 옮긴다', [['노드 2만 개', '블루프린트 두 개'], ['손으로 옮기기', '빠뜨리기 쉬움'], ['화면만 비교', '어디가 틀렸는지 모름']], [['번역기', '그래프를 C++ 초안으로'], ['C++로 이전', '묶음을 나눠서'], ['값 대조', '이전 전후 비교'], ['빠진 부분 발견', '고쳐서 다시 번역']], '옮기는 도구와 확인하는 도구를 함께 만들었다');
compare('card-cut-frame', '컷 순간 튀던 첫 프레임을 잡는다', [['컷 신호 도착', '카메라 전환'], ['바로 화면 캡처', '카메라 계산 전'], ['이전 위치가 찍힘', '한 프레임 튐']], [['캐릭터 계산', '자세 확정'], ['카메라 계산', '위치 확정'], ['화면 캡처', '맨 마지막'], ['튀지 않는 컷', '한 프레임 늦게 전환']], '1프레임 늦는 대신 튀지 않는 쪽을 골랐다');
compare('card-prop-grip', '버튼 하나로 소품을 쥔다', [['모캡으로 움직임', '손가락까지 실시간'], ['소품이 손에 안 붙음', '쥔 모양이 아님'], ['양손은 더 복잡', '서로 다른 소품']], [['버튼', '쥘 소품 선택'], ['손가락만 쥔 자세', '몸은 모캡 그대로'], ['바꿔 들기', '손마다 따로 관리'], ['놓으면 제자리', '크기와 위치 복원']], '모캡은 그대로 두고 손가락에만 자세를 얹는다');
compare('card-ai-toolset', 'AI에게 우리 규칙을 아는 도구를 준다', [['엔진 기본 AI 툴', '노드를 하나씩 조립'], ['재질은 완성', '동작은 함'], ['우리 규칙은 모름', '사람이 다시 확인']], [['규칙 단위 툴 6종', '만들기와 조회'], ['규칙 검사 7종', '에러 · 경고 · 정보'], ['값을 다시 읽기', '성공했는지 확인']], '더 많은 기능보다 더 높은 단위의 도구');
compare('card-ai-guardrail', 'AI를 막는 장치도 테스트한다', [['AI가 파일 수정', '저장소마다 다른 규칙'], ['훅이 검사', '고장 나면 그냥 통과'], ['조용히 꺼진 훅', '아무도 모름']], [['AI가 파일 수정', '맞는 규칙을 골라 줌'], ['훅이 검사', '어기면 차단'], ['훅을 자동 테스트', '막을 것과 통과할 것']], '보안 장치가 아니라 AI의 실수를 줄이는 장치다');
compare('card-render-hub', '큰 렌더 파일은 끝에서 끝으로 바로 보낸다', [['작업자 PC', '수 GB 렌더'], ['VPN과 NAS 경유', '느리고 끊기면 처음부터'], ['이름 · 버전 수작업', '엉뚱한 버전이 쌓임']], [['작업자 PC', '32MB 조각으로 전송'], ['렌더 PC로 직통', '끊긴 곳부터 이어서'], ['이름 · 버전 자동', '권한과 기록까지 허브가']], '중간 저장소를 뺐다면, 그 역할은 허브가 떠맡는다');
compare('card-render-verify', '올라왔다고 바로 검토하지 않는다', [['렌더 파일 생성', '다 쓴 건지 알 수 없음'], ['바로 컨펌 요청', '검사 없음'], ['깨진 영상을 검토', '빠진 프레임 · 어긋난 속도']], [['다 쓴 파일만 감지', '검증 중으로 표시'], ['원본과 대조', '프레임 수 · 속도 · 결손'], ['통과한 것만 컨펌', '실패는 이유와 함께 알림']], '장비 문제는 작업 실패로 찍지 않고 다시 시도한다');
compare('card-vcam', '아이폰 6대가 카메라 6대가 된다', [['키보드 카메라', '기존 조작 방식'], ['손으로 찍고 싶다', '실제 카메라처럼'], ['6대를 동시에', '조준 방식도 각각']], [['아이폰 6대', '움직임을 실시간 전송'], ['조준 방식 3가지', '폰 방향 · 셀피 · 캐릭터 추적'], ['손으로 찍는 가상 카메라', '프리셋으로 한 번에 배치']], '전용 장비 없이 감독이 직접 들고 찍는다');
compare('card-livelink', '5명의 몸과 얼굴을 한 박자로', [['신호 10개', '몸 5 · 얼굴 5'], ['도착 시간 제각각', '유선 약 10ms · 무선 30~50ms'], ['몸과 표정이 어긋남', '이름과 연결도 복잡']], [['몸 5명은 한 통로', '포트 하나로 통합'], ['얼굴 5명은 고정 주소', '아이폰마다 지정'], ['3프레임 모아 정렬', '몸과 표정이 함께 움직임']], '빠른 신호를 잠깐 기다리게 해서 모두를 맞춘다');
compare('card-retarget', '모캡 옮기기를 매번 새로 하지 않는다', [['모캡 데이터', '몸과 얼굴'], ['캐릭터에 수작업', '매번 반복'], ['소품 규칙 제각각', '아티스트마다 다름']], [['인식부터 리타겟까지', '순서를 자동화'], ['발 각도는 슬라이더로', '캐릭터별 실시간 조정'], ['소품은 두 종류로', '움직이는 것 · 고정된 것']], '아티스트가 엔진 규칙을 몰라도 되게 만든다');
compare('card-asset-lifecycle', '요청부터 컨펌까지 한 줄로 흐른다', [['채팅으로 요청', '말로 오가는 상태'], ['누락 · 중복 작업', '여러 손을 거치며'], ['검수 없이 통과', '자주 발생']], [['요청 폼', '접수하면 목록에 등록'], ['시작하면 폴더 생성', '규칙대로 자동으로'], ['제출할 때 검사', '틀리면 접수 차단'], ['컨펌 · 리테이크', '버튼으로 판정']], '사람이 잊어도 흐름은 잊지 않는다');
compare('card-asset-gate', '규칙 위반을 세 곳에서 잡는다', [['에셋 수백 개', '이름 · 폴더 규칙'], ['사람이 눈으로 확인', '다 볼 수 없음'], ['엔진까지 흘러감', '되돌리는 비용 증가']], [['올릴 때 · 저장소 · 엔진', '세 곳에서 검사'], ['담당 채팅방으로', '새 위반 · 재발 · 해결 구분'], ['방치되면 다시 알림', '7일 · 14일']], '한 번 훑는 검사가 아니라 해결될 때까지 따라간다');
compare('card-asset-identity', '사람이 부르는 이름과 시스템 이름을 나눈다', [['이름 칸 하나', '한글과 영문이 섞임'], ['폴더에 한글', '깨진 경로 발생'], ['무엇인지 구분 못 함', '요청할 때 혼란']], [['이름 두 개를 보관', '한글 이름 · 영문 코드'], ['사람에게는 한글', '요청 · 알림 · 보고'], ['시스템에는 영문', '자동 생성, 두 번 검사']], '이름은 하나가 아니라 보는 사람마다 다르다');
compare('card-dashboard', '설치 프로그램 대신 브라우저로', [['윈도우 전용 런처', '글자 깨짐 · 멈춤'], ['상태를 볼 수 없음', '실시간 확인 불가'], ['30인에게 배포', '쓰기엔 안정성 부족']], [['웹 대시보드', '브라우저 화면으로'], ['저장소 상태 한눈에', '실시간 로그'], ['역할별 화면', '클릭 한 번으로 실행']], '팀 전체가 쓸 도구는 웹이 답이었다');
compare('card-launcher', '사용자가 아무것도 하지 않아도 최신 버전', [['직접 버전 확인', '사용자 몫'], ['전체 다시 받기', '매번 수동 설치'], ['버전이 제각각', '설치 경로마다 다름']], [['런처가 확인', '켜면 자동으로'], ['바뀐 파일만', '받아서 적용'], ['항상 최신', '정식 · 베타 · 개발 채널']], '업데이트를 부탁하지 않고 없앤다');
compare('card-webinar', '3D 공간 안에서 얼굴 보고 회의한다', [['화상 회의', '영상만 따로'], ['3D 공간', '콘텐츠만 따로'], ['서로 합칠 수 없음', '기존 서비스의 한계']], [['화상 통화', '참가자끼리 직접 연결'], ['영상을 3D 화면으로', '공간 안에 배치'], ['한 화면에서 회의', '채팅 · 참가자 목록까지']], '프레임워크 사이로 데이터가 흐르게 만드는 일');
compare('card-db-cutover', '쓰고 있는 데이터를 단계별로 옮긴다', [['협업 도구가 원본', '화면 · 폼 · 자동화가 의존'], ['옮기는 중에도 기록', '값이 계속 바뀜'], ['한 번에 못 옮김', '멈추면 제작도 멈춤']], [['먼저 복제하고 대조', '원본은 그대로'], ['읽기부터 전환', '문제면 바로 되돌림'], ['쓰기까지 전환', '영역별로 하나씩'], ['옛 값은 못 덮음', '변경 순서 보장']], '되돌릴 수 있는 크기로 나눠서 옮긴다');
compare('card-asymmetric', '요청이 아니라 응답이 길을 잃었다', [['서버가 연결 요청', '사내망으로 전송'], ['응답은 VPN으로', '들어온 길과 다름'], ['연결 0회', '렌더가 안 보임']], [['같은 길로 연결', '오가는 경로 통일'], ['주소가 바뀌면 보고', '렌더 PC가 직접'], ['자동으로 다시 연결', '서버가 따라감']], '고정할 수 없는 값은, 아는 쪽이 알리게 한다');
compare('card-team-server', '한 사람이 빠져도 관리가 멈추지 않는다', [['계정 등록 수작업', '아티스트 15인 이상'], ['업데이트 직접 안내', '접속 현황 모름'], ['담당자 부재', '관리도 중단']], [['사내 서버 한 곳', '컨테이너로 상시 운영'], ['가입하면 승인', '관리자가 확인'], ['상태 자동 관리', '접속 · 업데이트 현황']], '클라우드 비용 없이 이미 있는 장비로 해결했다');
compare('card-release-parity', '내 PC에서만 되는 배포를 없앤다', [['배포 통로 두 곳', '내용물이 서로 다름'], ['새 PC 첫 실행', '항상 실패'], ['개발 PC는 정상', '재현되지 않음']], [['같은 묶음 하나', '두 통로에 동일하게'], ['필수 파일 7종 검사', '다르면 배포 중단'], ['첫 실행부터 동작', '설치 직후 바로 인식']], '검증은 빈 PC와 같은 상태에서 해야 한다');
compare('card-delta', '셰이더만 바뀌면 셰이더만 보낸다', [['100GB 엔진', '업데이트할 때마다'], ['전체 업로드', '무엇이 바뀌었든'], ['모두 다시 받기', '매번 통째로']], [['바뀐 곳 확인', '셰이더인지 코드인지'], ['셰이더만 바뀌면', '셰이더만 전송'], ['그 밖에는', '설치본을 나눠 전송']], '무엇이 바뀌었는지에 따라 보내는 방법을 나눈다');
compare('card-dry-deploy', '자동화를 저장소에서 배포한다', [['같은 규칙 복사', '실행하는 곳마다'], ['한쪽만 수정', '서로 달라짐'], ['무엇이 진짜인지 모름', '사고 반복']], [['규칙 원본 하나', '여기만 고친다'], ['실행하는 곳은 전달만', '로직 없음'], ['올리면 자동 배포', '외부가 멈춰도 계속']], '화면에서 고치지 않고 저장소에서 고쳐 배포한다');
compare('card-safe-write', '가입 한 번이 전원을 잠그지 않게', [['새 계정 등록', '권한 파일 직접 수정'], ['읽기 실패도 저장', '검사 없음'], ['팀 전원 접속 불가', '한 번의 실수로']], [['이상하면 쓰지 않음', '읽기 실패 · 항목 소실'], ['기존 계정과 비교', '권한까지 모두 확인'], ['하나라도 없으면 중단', '원본은 그대로']], '안전한 저장의 핵심은 쓰지 않을 조건이다');
compare('card-role-harness', '아티스트도 AI를 안전하게 쓴다', [['같은 AI 도구', '개발자 기준'], ['코드까지 수정', '의도하지 않은 변경'], ['막히면 개발자 호출', '설명부터 다시']], [['역할을 먼저 확인', '개발자 · 아티스트'], ['문서만 수정 허용', '기본 조치는 열어 둠'], ['문제 신고 한 곳', '근거를 갖춰 전달']], '막는 목록보다 막지 말아야 할 것을 먼저 정했다');
compare('card-rbac', '할 수 없는 일은 버튼부터 막는다', [['누구나 실행', '개발자 전용 작업까지'], ['두 번 클릭', '같은 작업 중복'], ['상태가 꼬임', '실수가 그대로 반영']], [['역할별 실행표', '허용된 작업만'], ['실행 중이면 거절', '중복 방지'], ['거부도 기록', '누가 언제 눌렀는지']], '안정성은 할 수 없게 막은 것에서 온다');

// ── 영역 한눈에: 흐름 한 줄 + 정한 기준 셋 ──
const area = (id, title, stages, rules, c, linked = true) => { D[`area-${id}`] = () => {
  const gap = 40, w = (1280 - gap * (stages.length - 1)) / stages.length;
  let b = stages.map(([a, d], i) => { const x = 64 + i * (w + gap), sub = wrap(d, 25, w - 28);
    return box({ x, y: 140, w, h: 240, c, hl: true }) + wrap(a, 34, w - 24).map((l, j, all) => t(x + w / 2, 230 - (all.length - 1) * 20 + j * 42, l, 34, '#fff', 800, 'middle')).join('') + sub.map((l, j) => t(x + w / 2, 304 + j * 33, l, 25, '#d4d4d8', 500, 'middle')).join('') + (linked && i < stages.length - 1 ? arrow(x + w + 5, 260, x + w + gap - 7, 260, c) : ''); }).join('');
  b += t(64, 440, '일하는 기준', 26, C[c][0], 800);
  rules.forEach((r, i) => { const y = 464 + i * 88; b += `<rect x="64" y="${y}" width="1280" height="74" rx="14" fill="#1a1a25" stroke="#27273a"/><circle cx="104" cy="${y + 37}" r="9" fill="${C[c][0]}"/>` + t(134, y + 48, r, 31, '#e4e4e7', 600); });
  return doc({ title, body: b }); }; };
area('graphics', '그래픽스 · 엔진', [['엔진 이식', 'UE 5.8'], ['툰 셰이딩', '조명 단계에서'], ['룩 조절', '아티스트가 직접'], ['방송 · 영상', '같은 그림']], ['원본 엔진은 따라갈 수 있는 형태로 유지한다', '화면 효과가 아니라 조명 계산에서 그림을 만든다', '조절은 프로그래머 없이 아티스트가 한다'], 'violet');
area('live', '라이브 방송', [['모캡 · 카메라', '실시간 입력'], ['프리뷰 PC', '조작 전담'], ['송출 PC', '4K 출력 전담'], ['생방송', 'BEGRITZ 유튜브']], ['한 PC에 조작과 송출을 함께 맡기지 않는다', '틀린 그림보다 없는 그림이 낫다', '내가 없어도 팀이 고칠 수 있어야 한다'], 'indigo');
area('cinematic', '시네마틱', [['촬영', '모션캡처 가상 카메라'], ['렌더', '직통으로 전송'], ['자동 검증', '프레임 · 속도 대조'], ['컨펌', '결정권자가 확정']], ['검증을 통과한 영상만 검토한다', '끊긴 전송은 처음부터가 아니라 이어서 한다', '사람이 정한 상태는 시스템이 되돌리지 않는다'], 'amber');
area('mocap', '모션캡처', [['몸 5명', '한 통로로 통합'], ['얼굴 5명', '아이폰'], ['시간 맞춤', '네트워크 타임코드'], ['유실 감시', '0.15초마다']], ['몸과 표정의 시간 기준을 네트워크 타임코드로 맞춘다', '끊기면 사람보다 먼저 시스템이 숨긴다', '반복되는 세팅은 저장해서 다시 쓴다'], 'pink');
area('pipeline', '제작 파이프라인', [['요청', '폼으로 접수'], ['작업', '폴더 자동 생성'], ['검사', '규칙 위반 차단'], ['컨펌', '승인 · 리테이크']], ['단계마다 문을 두고, 틀리면 넘어가지 않는다', '규칙의 원본은 한 곳에만 둔다', '사람 이름과 시스템 이름을 나눈다'], 'cyan');
area('frontend', '프론트엔드 · 프로덕트', [['사내 대시보드', '제작 현황 · 실행'], ['데스크톱 런처', '자동 업데이트'], ['3D 웹', '화상 회의'], ['제품 출시', 'Steam 운영']], ['팀 전체가 쓰는 도구는 설치 없이 웹으로', '역할마다 필요한 화면만 보여 준다', '업데이트는 사용자가 신경 쓰지 않게 한다'], 'green', false);
area('infra', '인프라', [['사내 서버', '컨테이너 운영'], ['네트워크', '경로 · 자동 복구'], ['데이터베이스', '단계별 이전'], ['팀 서비스', '계정 · 현황']], ['멈추지 않고, 되돌릴 수 있는 크기로 옮긴다', '바뀌는 값은 아는 쪽이 알리게 한다', '이미 있는 장비로 해결되면 새로 사지 않는다'], 'cyan', false);
area('devops', '데브옵스 · AI 운영', [['AI 가드레일', '훅과 테스트'], ['같은 묶음', '통로마다 동일'], ['자동 배포', '검사 뒤에만'], ['인계', '문서로 재개']], ['내 PC가 아니라 빈 PC에서 되는지 본다', '검사를 통과하지 못하면 내보내지 않는다', '못 끝낸 일은 버리지 않고 인계한다'], 'amber');
area('security', '보안', [['가입', '관리자 승인'], ['역할', '팀 · 직군 구분'], ['권한', '필요한 만큼만'], ['기록', '거부까지 남김']], ['권한은 필요한 만큼만 연다', '이상하면 저장하지 않고 멈춘다', '막는 것과 함께 막지 않을 것도 정한다'], 'red');

// ═════════════════════════ 실행 ═════════════════════════
const args = process.argv.slice(2);
// --check: 파일을 쓰지 않고, 저장된 svg · 이미지가 지금 코드와 facts.json 으로 만든 것과 같은지만 본다
const check = args.includes('--check');
const filter = args.filter((a) => a !== '--check');
const pick = (n) => !filter.length || filter.some((f) => n.includes(f));
if (check) {
  const small = (input, opt) => sharp(input, opt).resize(W / 2, H / 2, { fit: 'fill' }).flatten().greyscale().raw().toBuffer();
  const stale = [];
  await Promise.all(fs.readdirSync(DIR).filter((f) => f.endsWith('.svg') && pick(f)).map(async (f) => {
    const name = f.slice(0, -4);
    const saved = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\r\n/g, '\n');
    if (D[name] && D[name]().replace(/\r\n/g, '\n') !== saved) return stale.push(`${name}: svg 가 build.mjs · facts.json 과 다름`);
    const webp = path.join(IMG, `${name}.webp`);
    if (!fs.existsSync(webp)) return stale.push(`${name}: 이미지 없음`);
    const [a, b] = await Promise.all([small(Buffer.from(saved), { density: 144 }), small(webp)]);
    let off = 0;
    for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 48) off++;
    if (process.env.DEBUG_DIFF) console.log(name, off);
    if (off > 12) stale.push(`${name}: 이미지가 svg 와 다름 (${off}px)`);
  }));
  for (const n of Object.keys(D)) if (pick(n) && !fs.existsSync(path.join(DIR, `${n}.svg`))) stale.push(`${n}: 아직 생성하지 않음`);
  console.log(stale.length ? stale.join('\n') + '\n→ node docs/diagrams/build.mjs' : '도식 모두 최신');
  process.exit(stale.length ? 1 : 0);
}
for (const [name, fn] of Object.entries(D)) {
  if (pick(name)) fs.writeFileSync(path.join(DIR, `${name}.svg`), fn());
}
const svgs = fs.readdirSync(DIR).filter((f) => f.endsWith('.svg') && pick(f));
for (const f of svgs) {
  const name = f.replace(/\.svg$/, '');
  const img = sharp(path.join(DIR, f), { density: 144 }).resize(W, H);
  await img.clone().webp({ quality: 90 }).toFile(path.join(IMG, `${name}.webp`));
  if (name === 'dnable-cell-shading') await img.clone().jpeg({ quality: 88 }).toFile(path.join(IMG, `${name}.jpg`)); // og:image
  console.log('✓', name);
}
