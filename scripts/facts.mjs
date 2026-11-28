// 사실 수치 단일 정본(src/data/facts.json) ↔ 페이지 표면 동기화
//
//   node scripts/facts.mjs check   — 표면의 data-fact 값이 정본과 다르면 exit 1 (CI · /sync-dev)
//   node scripts/facts.mjs apply   — 정본 값을 모든 표면에 써 넣는다
//   node scripts/facts.mjs list    — 키별 값 · 사용 위치 수
//
// 표면 표기:  <span data-fact="dnable_commits">1,434</span>
//             <span data-fact="years" data-fmt="{}년+">6년+</span>      ({} = 값, 숫자는 천 단위 콤마)
//             data-target 속성이 있으면(히어로 카운터 애니메이션) 그 숫자도 같이 맞춘다.
// 2026-11-28 도입 — 블로그만 갱신되고 이력서·메인 수치가 제각각 낡아 있던 문제(1,760+ vs 1,010 vs 실제 1,434)
import fs from 'node:fs';

const FACTS = 'src/data/facts.json';
const SURFACES = ['index.html', 'resume.html', 'resume-product.html'];
const mode = process.argv[2] || 'check';

const facts = JSON.parse(fs.readFileSync(FACTS, 'utf8')).facts;
const fmt = (key, tmpl) => {
  const f = facts[key];
  const v = typeof f.value === 'number' ? f.value.toLocaleString('en-US') : String(f.value);
  return (tmpl || '{}').replace('{}', v);
};
// 여는 태그에 data-fact 가 있는, 자식 태그 없는 요소
const RX = /<(\w+)((?:\s+[\w-]+(?:="[^"]*")?)*?\s+data-fact="([\w-]+)"(?:\s+[\w-]+(?:="[^"]*")?)*)\s*>([^<]*)<\/\1>/g;

let bad = 0;
const used = {};
for (const file of SURFACES) {
  if (!fs.existsSync(file)) continue;
  let src = fs.readFileSync(file, 'utf8');
  const out = src.replace(RX, (whole, tag, attrs, key, inner) => {
    if (!facts[key]) { console.log(`✗ ${file}: 정본에 없는 키 '${key}'`); bad++; return whole; }
    used[key] = (used[key] || 0) + 1;
    const tmpl = (attrs.match(/data-fmt="([^"]*)"/) || [])[1];
    const want = fmt(key, tmpl);
    let newAttrs = attrs;
    const num = facts[key].value;
    if (/data-target="/.test(attrs) && typeof num === 'number') newAttrs = attrs.replace(/data-target="[^"]*"/, `data-target="${num}"`);
    // data-target 카운터는 0 에서 올라가므로 내용 대신 속성만 비교
    const isCounter = /data-target="/.test(attrs);
    const ok = isCounter ? newAttrs === attrs : inner.trim() === want;
    if (!ok) {
      if (mode === 'check') { console.log(`✗ ${file}: ${key} = '${isCounter ? (attrs.match(/data-target="([^"]*)"/) || [])[1] : inner.trim()}' (정본: '${isCounter ? num : want}')`); bad++; }
      return `<${tag}${newAttrs}>${isCounter ? inner : want}</${tag}>`;
    }
    return whole;
  });
  if (mode === 'apply' && out !== src) { fs.writeFileSync(file, out); console.log(`✓ ${file} 갱신`); }
}
if (mode === 'list') {
  for (const [k, f] of Object.entries(facts)) console.log(`${k.padEnd(18)} ${String(f.value).padEnd(8)} 사용 ${used[k] || 0}곳  — ${f.label}`);
}
for (const k of Object.keys(facts)) if (!used[k] && mode !== 'list') console.log(`· 경고: '${k}' 는 어느 표면에서도 쓰이지 않음`);
if (mode === 'check') {
  console.log(bad ? `\n[facts] 불일치 ${bad}건 — 정본(${FACTS})을 고친 뒤 node scripts/facts.mjs apply` : `[facts] OK — 표면 ${SURFACES.length}개가 정본과 일치`);
  process.exit(bad ? 1 : 0);
}
