// ============================================
// UI Interactions — Nav, Scroll, Typing, Counters, Popups
// ============================================

import { initCardGraph } from './card-graph.js';
import { archToSvg } from './arch-svg.js';

/** 이동하는 동안 카드 목록이 늦게 끼어들어 도착점이 밀리면 한 번 더 맞춘다. 사용자가 직접 움직이면 그만둔다 */
function settleOn(target) {
    const stop = new AbortController();
    const { signal } = stop;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type => window.addEventListener(type, () => stop.abort(), { signal, passive: true }));
    const fix = () => {
        const offset = target.getBoundingClientRect().top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        if (Math.abs(offset) > 4) target.scrollIntoView({ behavior: 'instant' });
    };
    window.addEventListener('scrollend', () => {
        fix();
        setTimeout(() => { if (!signal.aborted) fix(); stop.abort(); }, 600);
    }, { signal, once: true });
}

/** 여러 버튼 중 하나만 선택 상태로 */
function pick(buttons, chosen) {
    buttons.forEach(b => {
        b.classList.toggle('active', b === chosen);
        b.setAttribute('aria-pressed', String(b === chosen));
    });
}

/** Render a blog card's "Architecture": SVG for trees, <pre> for flow/box. */
function renderArch(arch) {
    const svg = archToSvg(arch);
    return svg
        ? `<div class="arch-svg">${svg}</div>`
        : `<pre class="blog-detail-arch">${arch}</pre>`;
}

/** Run `loader` once when `target` first nears the viewport (300px margin). */
function lazyLoadOnView(target, loader) {
    if (!target) return;
    const io = new IntersectionObserver((entries, obs) => {
        if (entries.some(e => e.isIntersecting)) {
            obs.disconnect();
            loader();
        }
    }, { rootMargin: '300px' });
    io.observe(target);
}

/**
 * Initializes all non-canvas UI behaviors:
 * navigation, typing effect, scroll reveal, counters, code popups,
 * blog cards, deep-dive toggles.
 */
export function initUI() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Navigation ---
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        const first = navLinks.querySelector('a');
        const setMenu = (open) => {
            navLinks.classList.toggle('open', open);
            navToggle.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', String(open));
        };
        navToggle.addEventListener('click', () => {
            const open = !navLinks.classList.contains('open');
            setMenu(open);
            if (open) first.focus({ preventScroll: true });
        });
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
        nav.addEventListener('keydown', (e) => {
            if (!navLinks.classList.contains('open')) return;
            if (e.key === 'Escape') { setMenu(false); navToggle.focus(); }
            if (e.key === 'Tab' && !e.shiftKey && document.activeElement === navToggle) { e.preventDefault(); first.focus(); }
            if (e.key === 'Tab' && e.shiftKey && document.activeElement === first) { e.preventDefault(); navToggle.focus(); }
        });
    }

    // --- Typing Effect ---
    const typedName = document.getElementById('typed-name');
    if (typedName) {
        const name = 'kim98828';
        let charIndex = 0;
        function typeChar() {
            if (charIndex < name.length) {
                typedName.textContent += name[charIndex++];
                setTimeout(typeChar, 150);
            }
        }
        if (reduce) typedName.textContent = name;
        else setTimeout(typeChar, 800);
    }

    // --- Counter Animation (eased) ---
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        if (reduce) { element.textContent = target; return; }
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            element.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // --- Scroll Reveal (IntersectionObserver) ---
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Stats counter — trigger once when hero stats enter viewport
    let statsAnimated = false;
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                document.querySelectorAll('.stat-number').forEach(num => animateCounter(num));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // --- Scroll: Nav Effect + Active Link ---
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        nav.classList.toggle('scrolled', currentScroll > 50);

        const atEnd = window.innerHeight + currentScroll >= document.documentElement.scrollHeight - 2;
        const line = currentScroll + 100;
        const current = atEnd
            ? sections[sections.length - 1]
            : [...sections].find(s => line >= s.offsetTop && line < s.offsetTop + s.offsetHeight);
        document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
            const on = a.getAttribute('href') === `#${current?.id}`;
            a.classList.toggle('active', on);
            if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
    });

    // --- 섹션 이동 (부드러운 정도는 CSS scroll-behavior 가 정한다) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = anchor.getAttribute('href');
            const target = document.querySelector(hash);
            if (!target) return;
            target.scrollIntoView();
            settleOn(target);
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
            if (location.hash !== hash) history.pushState(null, '', hash);
        });
    });

    // --- Lazy-load heavy data (blogData ~80KB, codeData ~48KB) ---
    // Defer until each consuming section approaches the viewport, then init.
    // Vite splits each dynamic import() into its own chunk, so the data is
    // fetched on demand rather than bundled into the initial payload.
    lazyLoadOnView(document.getElementById('card-graph'), () =>
        import('../data/blogData.js').then(m => initBlogCards(observer, m.blogData, m.blogCategories, m)).catch(() => {}));

    lazyLoadOnView(document.getElementById('skills'), () =>
        import('../data/codeData.js').then(m => initCodePopup(observer, m.codeData)).catch(() => {}));

    // --- Deep Dive Toggles ---
    document.querySelectorAll('.deepdive-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const content = document.getElementById(btn.dataset.target);
            if (!content) return;
            btn.classList.toggle('active');
            btn.setAttribute('aria-expanded', String(content.classList.toggle('open')));
        });
    });

    // --- Master Domain Filter (Technical Depth section) ---
    const masterFilter = document.getElementById('master-domain-filter');
    if (masterFilter) {
        const section = masterFilter.closest('section');
        const allCards = section.querySelectorAll('[data-domain]');
        const groups = section.querySelectorAll('.insights-grid, .qna-grid');
        const buttons = masterFilter.querySelectorAll('.domain-filter-btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                pick(buttons, btn);

                allCards.forEach(card => {
                    if (filter === 'all' || card.dataset.domain === filter) {
                        card.classList.remove('domain-hidden');
                        card.classList.add('domain-show');
                    } else {
                        card.classList.add('domain-hidden');
                        card.classList.remove('domain-show');
                    }
                });

                // 남은 카드가 없는 묶음은 바로 앞 제목까지 숨긴다
                groups.forEach(g => {
                    const display = g.querySelector('[data-domain]:not(.domain-hidden)') ? '' : 'none';
                    g.style.display = display;
                    g.previousElementSibling.style.display = display;
                });
                // 아래 그래프 · 목록도 같은 역할로 (아직 안 불러왔으면 active 표시만 남아 initBlogCards 가 읽는다)
                const lens = document.querySelector(`#blog-lens-filter [data-lens="${filter}"]`);
                if (lens) { pick(lens.parentElement.querySelectorAll('button'), lens); lens.click(); }
            });
        });
    }
}

// --- Code Popup ---
function initCodePopup(observer, codeData) {
    const popup = document.getElementById('code-popup');
    if (!popup || !codeData) return;

    const popupLabel = document.getElementById('code-popup-label');
    const popupLang = document.getElementById('code-popup-lang');
    const popupDesc = document.getElementById('code-popup-desc');
    const popupCode = document.getElementById('code-popup-code');
    const popupClose = document.getElementById('code-popup-close');
    let activeSkill = null;
    let hideTimeout = null;
    let pinned = false;             // 눌러서 연 팝업은 마우스가 벗어나도 남는다

    function showPopup(el, key) {
        const data = codeData[key];
        if (!data) return;
        popupLabel.textContent = data.label;
        popupLang.textContent = data.lang;
        popupDesc.textContent = data.desc;
        popupCode.innerHTML = data.code;

        const rect = el.getBoundingClientRect();
        popup.classList.add('active');

        if (window.innerWidth > 768) {
            const popupRect = popup.getBoundingClientRect();
            let top = rect.bottom + 10;
            let left = rect.left;
            if (left + popupRect.width > window.innerWidth - 20) left = window.innerWidth - popupRect.width - 20;
            if (left < 10) left = 10;
            if (top + popupRect.height > window.innerHeight - 20) top = rect.top - popupRect.height - 10;
            top = Math.max(70, Math.min(top, window.innerHeight - popupRect.height - 20));
            popup.style.top = top + 'px';
            popup.style.left = left + 'px';
        }
        activeSkill = el;
    }

    function hidePopup(returnFocus = false) {
        clearTimeout(hideTimeout);
        popup.classList.remove('active');
        if (returnFocus) activeSkill?.focus({ preventScroll: true });
        activeSkill = null;
        pinned = false;
    }
    const leave = (e) => {
        if (e.pointerType === 'mouse' && !pinned) hideTimeout = setTimeout(hidePopup, 200);
    };

    document.querySelectorAll('.skill-item[data-code]').forEach(item => {
        // 터치도 pointerenter 를 보내므로 마우스일 때만 — 아니면 탭 한 번에 열렸다가 click 에서 닫힌다
        item.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse') return;
            clearTimeout(hideTimeout);
            if (activeSkill === item) return;
            pinned = false;
            showPopup(item, item.dataset.code);
        });
        item.addEventListener('pointerleave', leave);
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            clearTimeout(hideTimeout);
            if (activeSkill === item && pinned) { hidePopup(); return; }
            showPopup(item, item.dataset.code);
            pinned = true;
            if (e.detail === 0) popup.querySelector('.code-block').focus({ preventScroll: true });   // 키보드로 연 경우
        });
    });

    popup.addEventListener('pointerenter', () => clearTimeout(hideTimeout));
    popup.addEventListener('pointerleave', leave);
    popup.addEventListener('keydown', (e) => { if (e.key === 'Tab') hidePopup(true); });   // 칩으로 돌아간 뒤 다음 칩으로
    popupClose.addEventListener('click', () => hidePopup(true));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && activeSkill) hidePopup(popup.contains(document.activeElement));
    });
    document.addEventListener('click', (e) => {
        if (!popup.contains(e.target) && !e.target.closest('.skill-item[data-code]')) hidePopup();
    });
}

// Category header icons (Feather-style line glyphs), keyed by category id.
// A new category adds its accent in blogData.js and its icon here.
const CAT_ICONS = {
    graphics:  '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    pipeline:  '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    live:      '<circle cx="12" cy="12" r="2"/><path d="M4.93 19.07a10 10 0 0 1 0-14.14M7.76 16.24a6 6 0 0 1 0-8.48M16.24 7.76a6 6 0 0 1 0 8.48M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    devops:    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    mocap:     '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    cinematic: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 12h20"/>',
    frontend:  '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    infra:     '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
    security:  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
};

// --- Blog Cards (role-lens filter × category sections) ---
function initBlogCards(observer, blogData, blogCategories, { blogLinks, blogShortNames }) {
    const blogGrid = document.getElementById('blog-grid');
    if (!blogGrid || !blogData) return;

    const INITIAL_PER_CAT = 3;      // cards shown before "+N more"
    const parent = blogGrid.parentElement;
    const lensFilter = document.getElementById('blog-lens-filter');
    const cats = Array.isArray(blogCategories) ? blogCategories : [];

    // Switch the grid container into a vertical stack of category sections.
    blogGrid.classList.add('blog-grid--sections');

    const cardsForLens = (lens) => {
        if (lens === 'all') return blogData;
        const match = blogData.filter(c => Array.isArray(c.domains) && c.domains.includes(lens));
        // Cards whose PRIMARY domain is the lens lead (stable), so each lens
        // surfaces its most representative work before secondary-tagged cards.
        return [
            ...match.filter(c => c.domains[0] === lens),
            ...match.filter(c => c.domains[0] !== lens),
        ];
    };

    // Group a card pool into ordered category buckets. Any card whose id is
    // unmapped falls into a trailing '기타' bucket so nothing silently drops.
    const cardToCat = new Map();
    cats.forEach(c => c.cards.forEach((id, order) => cardToCat.set(id, { cat: c.id, order })));
    function groupByCategory(pool, lens) {
        const buckets = new Map(cats.map(c => [c.id, []]));
        const misc = [];
        pool.forEach(card => {
            const place = cardToCat.get(card.id);
            (place ? buckets.get(place.cat) : misc).push(card);
        });
        // 전체 보기는 정해 둔 순서, 렌즈를 고르면 그 역할이 주력인 카드가 먼저
        const rank = card => (lens !== 'all' && card.domains[0] !== lens ? 1000 : 0) + cardToCat.get(card.id).order;
        buckets.forEach(list => list.sort((a, b) => rank(a) - rank(b)));
        const out = cats
            .map(c => ({ id: c.id, name: c.name, accent: c.accent, cards: buckets.get(c.id) }))
            .filter(g => g.cards.length > 0);
        if (misc.length) out.push({ id: 'misc', name: '기타', cards: misc });
        return out;
    }

    const detailHTML = (card) => `
                <div class="blog-detail-label">${card.image ? '결정' : 'Solution'}</div>
                <p class="blog-detail-text">${card.solution}</p>
                ${card.insight ? `<div class="blog-detail-label">Key Insight</div>
                <div class="blog-detail-insight">${card.insight}</div>` : ''}
                ${card.image ? `<a href="${import.meta.env.BASE_URL}images/${card.image}.webp" target="_blank" rel="noopener noreferrer"><img class="blog-detail-image" width="1408" height="768" src="${import.meta.env.BASE_URL}images/${card.image}.webp" alt="${card.title}" loading="lazy"></a>` : ''}
                ${card.arch ? `<div class="blog-detail-label">Architecture</div>${renderArch(card.arch)}` : ''}
    `;

    const cardHTML = (card, extraClass = '') => `
        <div class="blog-card reveal${extraClass}" data-tag="${card.tag}" data-id="${card.id}">
            <div class="blog-card-header">
                <span class="blog-tag" data-tag="${card.tag}">${card.tag}</span>
                <h4 class="blog-card-title">${card.title}</h4>
            </div>
            <p class="blog-card-problem">${card.problem}</p>
            <button type="button" class="blog-card-expand" aria-expanded="false" aria-label="${card.title} 상세">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                <span>Detail</span>
            </button>
            <div class="blog-card-detail">
                ${detailHTML(card)}
            </div>
        </div>
    `;

    const sectionHTML = (group) => {
        const cards = group.cards
            .map((card, i) => cardHTML(card, i >= INITIAL_PER_CAT ? ' blog-cat-hidden' : ''))
            .join('');
        const rest = Math.max(0, group.cards.length - INITIAL_PER_CAT);
        const more = rest > 0
            ? `<button class="blog-category-more" type="button"><span class="more-label">+${rest} more</span></button>`
            : '';
        const icon = CAT_ICONS[group.id] || '';
        const accentStyle = group.accent ? ` style="--cat-accent:${group.accent}"` : '';
        return `
            <section class="blog-category" data-cat="${group.id}"${accentStyle}>
                <header class="blog-category-head" role="button" tabindex="0" aria-expanded="true">
                    <svg class="chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                    ${icon ? `<span class="blog-category-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></span>` : ''}
                    <span class="blog-category-name">${group.name}</span>
                    <span class="blog-category-count">${group.cards.length}</span>
                </header>
                <div class="blog-category-body">
                    <div class="blog-category-grid">
                        ${group.id === 'misc' ? '' : `<a class="blog-area-map" href="${import.meta.env.BASE_URL}images/area-${group.id}.webp" target="_blank" rel="noopener noreferrer"><img width="1408" height="768" src="${import.meta.env.BASE_URL}images/area-${group.id}.webp" alt="${group.name} 한눈에 보기" loading="lazy"></a>`}
                        ${cards}
                    </div>
                    ${more}
                </div>
            </section>`;
    };

    // reveal: on initial load animate via observer; on lens switch show immediately (already in view)
    function reveal(el, immediate) {
        if (immediate) el.classList.add('visible');
        else observer.observe(el);
    }

    function render(lens, immediate) {
        parent.querySelectorAll('.blog-cta-overlay').forEach(el => el.remove());

        const pool = cardsForLens(lens);
        blogGrid.innerHTML = groupByCategory(pool, lens).map(sectionHTML).join('');

        // Visible cards animate in; cards behind "+N more" are pre-shown
        // (hidden by CSS) so they appear instantly when the section expands.
        blogGrid.querySelectorAll('.blog-card').forEach(el => {
            if (el.classList.contains('blog-cat-hidden')) el.classList.add('visible');
            else reveal(el, immediate);
        });

        const total = pool.length;
        const countText = (lens === 'all')
            ? `총 ${total}개의 Problem Solving 카드`
            : `이 렌즈에 해당하는 ${total}개 카드`;
        const cta = document.createElement('div');
        cta.className = 'blog-cta-overlay reveal';
        cta.innerHTML = `
            <div class="blog-cta-content">
                <p class="blog-cta-count">${countText}</p>
                <p class="blog-cta-text">상세 내용이 궁금하시면 연락해주세요</p>
                <a href="#contact" class="btn btn-primary blog-cta-btn">Contact Me</a>
            </div>
        `;
        blogGrid.insertAdjacentElement('afterend', cta);
        reveal(cta, immediate);
    }

    // 그래프 / 목록 전환 — 넓은 화면은 그래프, 휴대폰은 목록이 먼저
    const graphRoot = document.getElementById('card-graph');
    const viewSwitch = document.getElementById('blog-view');
    const graph = graphRoot && initCardGraph({
        root: graphRoot, cats, cards: blogData, links: blogLinks, shortNames: blogShortNames,
        detailHTML, imageBase: `${import.meta.env.BASE_URL}images/`,
    });
    const show = (view) => {
        parent.dataset.view = view;
        viewSwitch.querySelectorAll('button').forEach(b => {
            b.classList.toggle('active', b.dataset.view === view);
            b.setAttribute('aria-pressed', String(b.dataset.view === view));
        });
    };
    if (graph && viewSwitch) {
        viewSwitch.addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) show(b.dataset.view); });
        show(window.matchMedia('(min-width: 900px)').matches ? 'graph' : 'list');
    }

    const applyLens = (lens, immediate) => {
        render(lens, immediate);
        graph?.filter(new Set(cardsForLens(lens).map(c => c.id)));
    };
    if (lensFilter) {
        const buttons = lensFilter.querySelectorAll('.domain-filter-btn');
        buttons.forEach(btn => btn.addEventListener('click', () => { pick(buttons, btn); applyLens(btn.dataset.lens, true); }));
    }

    // Delegated clicks (attached once — blogGrid persists across re-renders):
    // category collapse, "+N more" expand, and per-card detail toggle.
    blogGrid.addEventListener('click', (e) => {
        const head = e.target.closest('.blog-category-head');
        if (head) {
            const collapsed = head.parentElement.classList.toggle('collapsed');
            head.setAttribute('aria-expanded', String(!collapsed));
            return;
        }

        const more = e.target.closest('.blog-category-more');
        if (more) {
            const cat = more.closest('.blog-category');
            const y = more.getBoundingClientRect().top;
            const expanded = cat.classList.toggle('expanded-all');
            const hiddenCount = cat.querySelectorAll('.blog-cat-hidden').length;
            more.querySelector('.more-label').textContent = expanded ? '접기' : `+${hiddenCount} more`;
            if (!expanded) window.scrollBy({ top: more.getBoundingClientRect().top - y, behavior: 'instant' });   // 접어도 보던 자리에 남는다
            return;
        }

        const card = e.target.closest('.blog-card');
        if (!card || e.target.closest('.blog-card-detail')) return;     // 본문의 그림 링크 · 글 선택은 접지 않는다
        const expanded = card.classList.toggle('expanded');
        card.querySelector('.blog-card-expand').setAttribute('aria-expanded', String(expanded));
        // 그림 카드는 펼치면 한 줄 전체로 옮겨 가므로 따라가서 보여 준다
        if (expanded && card.querySelector('.blog-detail-image')) card.scrollIntoView({ block: 'nearest' });
    });
    blogGrid.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.blog-category-head')) { e.preventDefault(); e.target.click(); }
    });

    applyLens(lensFilter?.querySelector('.active')?.dataset.lens || 'all', false);
}
