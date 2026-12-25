// 카드 그래프 — 영역(큰 점) 둘레에 카드(작은 점)를 놓고, 영역을 넘나드는 실제 연결만 선으로 잇는다.
// 위치는 계산식으로 고정된다(흔들림 없음). 연결 데이터는 blogData.js 의 blogLinks.
const NS = 'http://www.w3.org/2000/svg';
const WIDTH = 1200;
const HEIGHT = 800;
const FEATURED = 3;             // 이름까지 보여 주는 대표 카드 수 (영역별 앞 3장)
const RINGS = [74, 98, 122];    // 나머지 카드가 놓이는 반지름
const SPACING = 21;

// 서로 연결이 많은 영역끼리 이웃하도록 놓은 자리 [x, y]
const PLACE = {
    live: [160, 145], mocap: [560, 115], graphics: [950, 145],
    cinematic: [135, 405], infra: [535, 395], pipeline: [940, 420],
    frontend: [160, 670], security: [565, 680], devops: [950, 675],
};

const svg = (tag, attrs = {}, parent = null) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (parent) parent.append(el);
    return el;
};

function layout(cats) {
    const nodes = new Map();
    cats.forEach(cat => {
        const [cx, cy] = PLACE[cat.id];
        cat.cards.slice(0, FEATURED).forEach((id, i) => {
            nodes.set(id, { id, cat, x: cx + [64, 88, 64][i], y: cy + (i - 1) * 52, featured: true });
        });
        // 이름이 없는 카드는 왼쪽 반원에 고리 모양으로
        let rest = cat.cards.slice(FEATURED);
        const arc = Math.PI * 1.12;
        RINGS.forEach((r, ring) => {
            const room = ring === RINGS.length - 1 ? rest.length : Math.floor(arc * r / SPACING);
            const row = rest.slice(0, room);
            rest = rest.slice(room);
            const step = row.length > 1 ? Math.min(arc / (row.length - 1), 0.42) : 0;
            row.forEach((id, i) => {
                const a = Math.PI + (i - (row.length - 1) / 2) * step;
                nodes.set(id, { id, cat, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
            });
        });
    });
    return nodes;
}

export function initCardGraph({ root, cats, cards, links, shortNames, detailHTML, imageBase }) {
    const byId = new Map(cards.map(c => [c.id, c]));
    const nodes = layout(cats);
    const near = new Map([...nodes.keys()].map(id => [id, []]));
    links.forEach(([a, b, why]) => { near.get(a).push([b, why]); near.get(b).push([a, why]); });

    root.innerHTML = `
        <div class="card-graph-scroll"></div>
        <p class="card-graph-tip" aria-hidden="true"></p>
        <aside class="card-graph-panel" aria-live="polite" hidden></aside>`;
    const panel = root.querySelector('.card-graph-panel');
    const tip = root.querySelector('.card-graph-tip');
    const canvas = svg('svg', { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: 'group', 'aria-label': `카드 ${cards.length}장과 영역 사이의 연결` }, root.querySelector('.card-graph-scroll'));

    const lineLayer = svg('g', {}, canvas);
    const nodeLayer = svg('g', {}, canvas);
    const lines = links.map(([a, b]) => {
        const p = nodes.get(a), q = nodes.get(b);
        const mx = (p.x + q.x) / 2 - (q.y - p.y) * 0.12, my = (p.y + q.y) / 2 + (q.x - p.x) * 0.12;
        return { a, b, el: svg('path', { class: 'graph-link', d: `M${p.x} ${p.y}Q${mx} ${my} ${q.x} ${q.y}` }, lineLayer) };
    });
    nodes.forEach(n => {
        const [cx, cy] = PLACE[n.cat.id];
        svg('path', { class: 'graph-spoke', 'data-id': n.id, d: `M${cx} ${cy}L${n.x} ${n.y}`, style: `--cat-accent:${n.cat.accent}` }, lineLayer);
    });

    const button = (attrs, label) => svg('g', { role: 'button', tabindex: '0', 'aria-label': label, ...attrs }, nodeLayer);
    cats.forEach(cat => {
        const [x, y] = PLACE[cat.id];
        const g = button({ class: 'graph-hub', 'data-hub': cat.id, style: `--cat-accent:${cat.accent}` }, `${cat.name} 영역, 카드 ${cat.cards.length}장`);
        svg('circle', { cx: x, cy: y, r: 44 }, g);
        const words = cat.name.split(cat.name.includes(' · ') ? ' · ' : ' ');
        words.forEach((w, i) => { svg('text', { x, y: y + 5 + (i - (words.length - 1) / 2) * 18 }, g).textContent = w; });
    });
    nodes.forEach(n => {
        const card = byId.get(n.id);
        const g = button({ class: `graph-node${n.featured ? ' featured' : ''}`, 'data-id': n.id, style: `--cat-accent:${n.cat.accent}` }, card.title);
        if (!n.featured) g.setAttribute('tabindex', '-1');      // 키보드는 영역 → 카드 목록으로 간다
        svg('circle', { class: 'graph-hit', cx: n.x, cy: n.y, r: 11 }, g);
        svg('circle', { class: 'graph-dot', cx: n.x, cy: n.y, r: n.featured ? 8 : near.get(n.id).length ? 6.5 : 5 }, g);
        if (n.featured) svg('text', { x: n.x + 15, y: n.y + 5 }, g).textContent = shortNames[n.id];
    });

    let selected = null;            // { id } 또는 { hub }
    function highlight(target) {
        const on = new Set();
        if (target?.id) { on.add(target.id); near.get(target.id).forEach(([id]) => on.add(id)); }
        if (target?.hub) {
            const own = cats.find(c => c.id === target.hub).cards;
            own.forEach(id => { on.add(id); near.get(id).forEach(([other]) => on.add(other)); });
        }
        canvas.classList.toggle('focused', on.size > 0);
        nodeLayer.querySelectorAll('.graph-node').forEach(g => g.classList.toggle('on', on.has(g.dataset.id)));
        nodeLayer.querySelectorAll('.graph-hub').forEach(g => g.classList.toggle('on', g.dataset.hub === target?.hub || on.has(target?.id) && nodes.get(target.id).cat.id === g.dataset.hub));
        const mine = id => (target?.hub ? nodes.get(id).cat.id === target.hub : id === target?.id);
        lines.forEach(l => l.el.classList.toggle('on', !!target && (mine(l.a) || mine(l.b))));
    }

    const cardButton = (id, note = '') => `<button type="button" class="graph-jump" data-open="${id}" style="--cat-accent:${nodes.get(id).cat.accent}">${byId.get(id).title}${note ? `<small>${nodes.get(id).cat.name} · ${note}</small>` : ''}</button>`;
    function open(target) {
        selected = target;
        const x = target.hub ? PLACE[target.hub][0] : nodes.get(target.id).x;
        const cat = target.hub ? cats.find(c => c.id === target.hub) : nodes.get(target.id).cat;
        const body = target.hub
            ? `<h4>${cat.name}</h4>
               <a href="${imageBase}area-${cat.id}.webp" target="_blank" rel="noopener noreferrer"><img class="blog-detail-image" width="1408" height="768" src="${imageBase}area-${cat.id}.webp" alt="${cat.name} 한눈에 보기"></a>
               <div class="blog-detail-label">카드 ${cat.cards.length}장</div>${cat.cards.map(id => cardButton(id)).join('')}`
            : `<h4>${byId.get(target.id).title}</h4>
               <div class="blog-detail-label">문제</div><p class="blog-detail-text">${byId.get(target.id).problem}</p>
               ${detailHTML(byId.get(target.id))}
               ${near.get(target.id).length ? `<div class="blog-detail-label">이어진 작업</div>${near.get(target.id).map(([id, why]) => cardButton(id, why)).join('')}` : ''}`;
        panel.innerHTML = `<button type="button" class="graph-close" aria-label="닫기">&times;</button><button type="button" class="graph-area" data-area="${cat.id}" style="--cat-accent:${cat.accent}">${cat.name}</button>${body}`;
        panel.classList.toggle('left', x > WIDTH / 2);
        panel.hidden = false;
        panel.scrollTop = 0;
        highlight(target);
        // 좁은 화면에서는 상세 창이 그래프 아래에 붙으므로 따라가서 보여 준다
        if (!window.matchMedia('(min-width: 900px)').matches) panel.scrollIntoView({ block: 'start' });
    }
    function close() { selected = null; panel.hidden = true; highlight(null); }

    const targetOf = el => {
        const g = el.closest?.('.graph-node, .graph-hub');
        return g && (g.dataset.hub ? { hub: g.dataset.hub } : { id: g.dataset.id });
    };
    canvas.addEventListener('click', e => { const t = targetOf(e.target); if (t) open(t); else close(); });
    canvas.addEventListener('keydown', e => {
        const t = targetOf(e.target);
        if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(t); }
    });
    root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    panel.addEventListener('click', e => {
        if (e.target.closest('.graph-close')) return close();
        const jump = e.target.closest('[data-open]');
        const area = e.target.closest('[data-area]');
        if (jump) open({ id: jump.dataset.open });
        else if (area) open({ hub: area.dataset.area });
    });
    canvas.addEventListener('pointerover', e => {
        if (e.pointerType !== 'mouse') return;
        const t = targetOf(e.target);
        if (!t) return;
        highlight(t);
        if (!t.id) { tip.classList.remove('show'); return; }
        const box = root.getBoundingClientRect(), dot = e.target.closest('.graph-node').querySelector('.graph-dot').getBoundingClientRect();
        tip.textContent = byId.get(t.id).title;
        tip.style.left = `${Math.min(Math.max(dot.left - box.left, 150), box.width - 150)}px`;
        tip.style.top = `${dot.top - box.top - 10}px`;
        tip.classList.add('show');
    });
    canvas.addEventListener('pointerout', e => {
        if (targetOf(e.relatedTarget || canvas)) return;
        tip.classList.remove('show');
        highlight(selected);
    });

    return {
        filter(ids) {               // 역할을 고르면 해당 없는 카드와 선을 흐리게
            canvas.querySelectorAll('.graph-node, .graph-spoke').forEach(g => g.classList.toggle('off', !ids.has(g.dataset.id)));
            lines.forEach(l => l.el.classList.toggle('off', !(ids.has(l.a) && ids.has(l.b))));
        },
    };
}
