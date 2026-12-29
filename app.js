/* =====================================================================
   Veenus Veena — Main Portfolio Orchestration
   Theme/Accent manager, Scroll spy, Case studies & slide-over drawer,
   Architecture diagram, Command Palette (Ctrl/Cmd+K), Printable Resume,
   Contact validation & Toast notifications.
   ===================================================================== */
(function () {
  const DATA = window.VEENA_DATA;
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* -------------------------------------------------------------------
     Toast System
     ------------------------------------------------------------------- */
  function toast(message) {
    const stack = $('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  window.VEENA_APP = { toast };

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied ${label || text}`);
    } catch {
      toast('Clipboard unavailable — please copy manually.');
    }
  }

  /* -------------------------------------------------------------------
     Theme & Accent Manager
     ------------------------------------------------------------------- */
  const root = document.documentElement;
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('vv-theme', theme); } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fb' : '#080a0f');
  }

  function setAccent(accent, quiet) {
    root.setAttribute('data-accent', accent);
    try { localStorage.setItem('vv-accent', accent); } catch {}
    $$('[data-set-accent]').forEach((sw) => sw.classList.toggle('active', sw.dataset.setAccent === accent));
    if (!quiet) toast(`Accent switched to ${accent}`);
  }

  function initTheme() {
    let savedTheme = 'dark';
    let savedAccent = 'cyan';
    try {
      savedTheme = localStorage.getItem('vv-theme') || 'dark';
      savedAccent = localStorage.getItem('vv-accent') || 'cyan';
    } catch {}
    setTheme(savedTheme);
    setAccent(savedAccent, true);

    $('theme-toggle')?.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      toast(`Switched to ${next} mode`);
    });

    $$('[data-set-accent]').forEach((btn) => {
      btn.addEventListener('click', () => setAccent(btn.dataset.setAccent));
    });
  }

  /* -------------------------------------------------------------------
     Role Rotator
     ------------------------------------------------------------------- */
  function initRoleRotator() {
    const el = $('role-rotator');
    if (!el) return;
    let i = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    setInterval(() => {
      i = (i + 1) % DATA.profile.roles.length;
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = DATA.profile.roles[i];
        el.style.opacity = '1';
      }, 180);
    }, 3000);
    el.style.transition = 'opacity 0.18s ease';
  }

  /* -------------------------------------------------------------------
     Card Pointer Glow
     ------------------------------------------------------------------- */
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card-glow');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* -------------------------------------------------------------------
     Stats Strip & Animated Counters
     ------------------------------------------------------------------- */
  function renderStats() {
    const grid = $('stats-grid');
    if (!grid) return;
    grid.innerHTML = DATA.stats
      .map(
        (s, idx) => `
      <div class="stat-card" data-tone="${s.accent}">
        <div class="stat-val" data-stat-idx="${idx}">${s.staticText ? esc(s.staticText) : `0<span>${esc(s.suffix)}</span>`}</div>
        <div class="stat-label">${esc(s.label)}</div>
      </div>`
      )
      .join('');

    const runCounters = () => {
      DATA.stats.forEach((s, idx) => {
        if (s.staticText) return;
        const el = grid.querySelector(`[data-stat-idx="${idx}"]`);
        if (!el) return;
        const start = performance.now();
        const dur = 850;
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.round(s.value * eased);
          el.innerHTML = `${val}<span>${esc(s.suffix)}</span>`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };

    if ('IntersectionObserver' in window) {
      let done = false;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting) && !done) {
            done = true;
            runCounters();
            obs.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(grid);
    } else {
      runCounters();
    }
  }

  /* -------------------------------------------------------------------
     Custom SVG Mini-Visuals for Case Studies
     ------------------------------------------------------------------- */
  function caseVisualSvg(id, tone) {
    const map = {
      rentokil: `<svg viewBox="0 0 260 96" width="240" height="88" fill="none" aria-hidden="true">
        <rect x="14" y="18" width="68" height="60" rx="8" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
        <rect x="24" y="30" width="48" height="6" rx="3" fill="${tone}" fill-opacity=".8"/>
        <rect x="24" y="44" width="38" height="5" rx="2.5" fill="currentColor" fill-opacity=".25"/>
        <rect x="24" y="56" width="44" height="5" rx="2.5" fill="currentColor" fill-opacity=".25"/>
        <path d="M84 48h28m0 0-7-6m7 6-7 6" stroke="${tone}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="116" y="18" width="68" height="60" rx="8" stroke="${tone}" stroke-opacity=".65" stroke-width="1.5"/>
        <circle cx="150" cy="42" r="10" stroke="${tone}" stroke-width="2"/>
        <path d="m146 42 3 3 6-6" stroke="${tone}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="130" y="60" width="40" height="5" rx="2.5" fill="${tone}" fill-opacity=".5"/>
        <path d="M186 48h24" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="4 3" stroke-width="1.5"/>
        <rect x="212" y="26" width="34" height="44" rx="7" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
        <circle cx="229" cy="42" r="4" fill="${tone}"/>
        <circle cx="229" cy="56" r="4" fill="${tone}" fill-opacity=".4"/>
      </svg>`,
      'novo-nordisk': `<svg viewBox="0 0 260 96" width="240" height="88" fill="none" aria-hidden="true">
        <rect x="18" y="16" width="110" height="64" rx="8" stroke="${tone}" stroke-opacity=".6" stroke-dasharray="5 3" stroke-width="1.5"/>
        <rect x="28" y="26" width="36" height="8" rx="4" fill="${tone}"/>
        <rect x="28" y="42" width="88" height="6" rx="3" fill="currentColor" fill-opacity=".28"/>
        <rect x="28" y="54" width="64" height="6" rx="3" fill="currentColor" fill-opacity=".2"/>
        <rect x="148" y="16" width="94" height="28" rx="7" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
        <rect x="158" y="26" width="52" height="8" rx="4" fill="${tone}" fill-opacity=".55"/>
        <rect x="148" y="52" width="94" height="28" rx="7" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
        <rect x="158" y="62" width="68" height="8" rx="4" fill="${tone}" fill-opacity=".85"/>
      </svg>`,
      humana: `<svg viewBox="0 0 260 96" width="240" height="88" fill="none" aria-hidden="true">
        <circle cx="62" cy="48" r="22" stroke="${tone}" stroke-width="2"/>
        <circle cx="62" cy="48" r="7" fill="${tone}"/>
        <ellipse cx="62" cy="48" rx="22" ry="9" stroke="${tone}" stroke-opacity=".5" transform="rotate(35 62 48)"/>
        <path d="M90 48h34" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>
        <rect x="126" y="30" width="44" height="36" rx="8" stroke="${tone}" stroke-width="1.6"/>
        <rect x="136" y="42" width="24" height="5" rx="2.5" fill="${tone}"/>
        <rect x="136" y="52" width="16" height="4" rx="2" fill="currentColor" fill-opacity=".3"/>
        <path d="M172 48h26" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>
        <path d="M222 26 244 66h-44l22-40Z" stroke="${tone}" stroke-opacity=".85" stroke-width="2" stroke-linejoin="round"/>
      </svg>`,
      techversant: `<svg viewBox="0 0 260 96" width="240" height="88" fill="none" aria-hidden="true">
        <rect x="20" y="20" width="64" height="56" rx="8" stroke="${tone}" stroke-width="1.6"/>
        <rect x="30" y="32" width="44" height="8" rx="4" fill="${tone}" fill-opacity=".8"/>
        <rect x="30" y="46" width="28" height="20" rx="4" fill="currentColor" fill-opacity=".16"/>
        <rect x="62" y="46" width="12" height="20" rx="4" fill="${tone}" fill-opacity=".35"/>
        <rect x="100" y="30" width="60" height="14" rx="5" fill="${tone}" fill-opacity=".22" stroke="${tone}"/>
        <rect x="100" y="52" width="42" height="14" rx="5" fill="currentColor" fill-opacity=".14"/>
        <rect x="176" y="22" width="64" height="52" rx="8" stroke="currentColor" stroke-opacity=".28" stroke-width="1.5"/>
        <circle cx="208" cy="48" r="12" stroke="${tone}" stroke-width="2"/>
        <path d="M208 42v6l4 3" stroke="${tone}" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
      skyislimit: `<svg viewBox="0 0 260 96" width="240" height="88" fill="none" aria-hidden="true">
        <rect x="18" y="18" width="68" height="60" rx="8" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
        <rect x="96" y="18" width="68" height="60" rx="8" stroke="${tone}" stroke-width="1.8"/>
        <rect x="174" y="18" width="68" height="60" rx="8" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
        <rect x="30" y="30" width="44" height="10" rx="4" fill="currentColor" fill-opacity=".2"/>
        <rect x="108" y="30" width="44" height="10" rx="4" fill="${tone}"/>
        <rect x="186" y="30" width="44" height="10" rx="4" fill="currentColor" fill-opacity=".2"/>
        <rect x="108" y="48" width="44" height="18" rx="5" fill="${tone}" fill-opacity=".24"/>
      </svg>`,
      hodo: `<svg viewBox="0 0 260 96" width="240" height="88" fill="none" aria-hidden="true">
        <rect x="20" y="16" width="220" height="64" rx="10" stroke="currentColor" stroke-opacity=".24" stroke-width="1.5"/>
        <path d="M36 62 72 44 106 54 142 30 178 40 222 24" stroke="${tone}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="72" cy="44" r="3.5" fill="${tone}"/>
        <circle cx="142" cy="30" r="3.5" fill="${tone}"/>
        <circle cx="222" cy="24" r="4" fill="${tone}"/>
        <rect x="36" y="68" width="38" height="4" rx="2" fill="currentColor" fill-opacity=".25"/>
        <rect x="84" y="68" width="54" height="4" rx="2" fill="currentColor" fill-opacity=".18"/>
      </svg>`
    };
    return map[id] || '';
  }

  /* -------------------------------------------------------------------
     Case Studies Grid & Slide-Over Drawer
     ------------------------------------------------------------------- */
  let activeFilter = 'all';

  function renderCases() {
    const grid = $('cases-grid');
    if (!grid) return;
    const list =
      activeFilter === 'all'
        ? DATA.caseStudies
        : DATA.caseStudies.filter((c) => c.filters.includes(activeFilter));

    grid.innerHTML = list
      .map(
        (c) => `
      <article class="case-card card-glow" data-tone="${c.accent}" data-case-id="${c.id}" tabindex="0" role="button" aria-label="Inspect case study: ${esc(c.title)}">
        <div class="case-head">
          <span class="case-idx">${esc(c.index)}</span>
          <span class="case-period">${esc(c.period)}</span>
        </div>
        <div class="case-visual">${caseVisualSvg(c.id, `var(--${c.accent})`)}</div>
        <h3>${esc(c.title)}</h3>
        <div class="case-domain">${esc(c.client)} &middot; ${esc(c.domain)}</div>
        <p class="case-tagline">${esc(c.tagline)}</p>
        <div class="tag-list">
          ${c.stack.slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
        <div class="case-foot">
          <span>Inspect Architecture</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </article>`
      )
      .join('');
  }

  function openCaseDrawer(id) {
    const c = DATA.caseStudies.find((item) => item.id === id);
    if (!c) return;
    $('drawer-eyebrow').textContent = `CASE STUDY ${c.index} · ${c.domain.toUpperCase()}`;
    $('drawer-body').innerHTML = `
      <div data-tone="${c.accent}">
        <h2 id="drawer-title">${esc(c.title)}</h2>
        <div class="drawer-meta" style="margin-top:10px">
          <span>Client: ${esc(c.client)}</span>
          <span>Org: ${esc(c.company)}</span>
          <span>${esc(c.period)}</span>
        </div>
        <p style="margin-top:16px;color:var(--text-soft);font-size:15.5px;line-height:1.65">${esc(c.summary)}</p>
      </div>

      <div class="drawer-section" data-tone="${c.accent}">
        <h4>Architecture Flow</h4>
        <div class="arch-flow-mini">
          ${c.architecture
            .map((a) => `<div class="arch-flow-node"><strong>${esc(a.layer)}</strong><span>${esc(a.desc)}</span></div>`)
            .join('')}
        </div>
      </div>

      <div class="drawer-section">
        <h4>Key Contributions</h4>
        <ul class="drawer-list">
          ${c.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-section">
        <h4>Deliverables</h4>
        <ul class="drawer-list">
          ${c.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-section">
        <h4>Technologies &amp; Practices</h4>
        <div class="tag-list">${c.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </div>
    `;
    $('drawer-backdrop').hidden = false;
    $('case-drawer').hidden = false;
    document.body.style.overflow = 'hidden';
    $('close-drawer').focus();
  }

  function closeCaseDrawer() {
    $('drawer-backdrop').hidden = true;
    $('case-drawer').hidden = true;
    document.body.style.overflow = '';
  }

  function initCases() {
    renderCases();
    $('work-filters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      $$('#work-filters .chip').forEach((c) => c.classList.toggle('active', c === btn));
      renderCases();
    });

    const grid = $('cases-grid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('[data-case-id]');
        if (card) openCaseDrawer(card.dataset.caseId);
      });
      grid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const card = e.target.closest('[data-case-id]');
          if (card) {
            e.preventDefault();
            openCaseDrawer(card.dataset.caseId);
          }
        }
      });
    }

    $('close-drawer')?.addEventListener('click', closeCaseDrawer);
    $('drawer-backdrop')?.addEventListener('click', closeCaseDrawer);
  }

  /* -------------------------------------------------------------------
     Architecture Explorer & Skills Matrix
     ------------------------------------------------------------------- */
  let activeLayer = 'presentation';

  function renderArch() {
    const layersEl = $('arch-layers');
    const detailEl = $('arch-detail');
    if (!layersEl || !detailEl) return;

    layersEl.innerHTML = DATA.archLayers
      .map(
        (l) => `
      <button type="button" class="arch-layer-btn ${l.id === activeLayer ? 'active' : ''}" data-tone="${l.accent}" data-layer="${l.id}" role="tab" aria-selected="${l.id === activeLayer}">
        <span>${esc(l.label)}</span>
        <span>${l.tools.length} tools</span>
      </button>`
      )
      .join('');

    const cur = DATA.archLayers.find((l) => l.id === activeLayer) || DATA.archLayers[0];
    detailEl.setAttribute('data-tone', cur.accent);
    detailEl.innerHTML = `
      <h3>${esc(cur.label)}</h3>
      <p>${esc(cur.summary)}</p>
      <div class="skill-pills">
        ${cur.tools.map((t) => `<span class="skill-pill">${esc(t)}</span>`).join('')}
      </div>
      <div class="arch-proof">
        <strong>Production Proof</strong>
        ${esc(cur.proof)}
      </div>
    `;
  }

  function renderSkills() {
    const grid = $('skills-grid');
    if (!grid) return;
    grid.innerHTML = DATA.skillGroups
      .map(
        (g) => `
      <article class="skill-card" data-tone="${g.accent}">
        <div class="skill-card-head">
          <h3>${esc(g.title)}</h3>
          <span class="case-idx">${esc(g.index)}</span>
        </div>
        <p>${esc(g.desc)}</p>
        <div class="skill-pills">
          ${g.skills.map((s) => `<span class="skill-pill">${esc(s)}</span>`).join('')}
        </div>
      </article>`
      )
      .join('');
  }

  function initArchAndSkills() {
    renderArch();
    renderSkills();
    $('arch-layers')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-layer]');
      if (!btn) return;
      activeLayer = btn.dataset.layer;
      renderArch();
    });
  }

  /* -------------------------------------------------------------------
     Career Timeline
     ------------------------------------------------------------------- */
  function renderTimeline() {
    const el = $('timeline');
    if (!el) return;
    el.innerHTML = DATA.timeline
      .map(
        (t) => `
      <li class="tl-item" data-tone="${t.accent}">
        <div class="tl-top">
          <span class="tl-period">${esc(t.period)}</span>
          ${t.current ? '<span class="tl-now">Current Role</span>' : ''}
        </div>
        <h3>${esc(t.role)}</h3>
        <div class="tl-org">${esc(t.org)}</div>
        <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </li>`
      )
      .join('');
  }

  /* -------------------------------------------------------------------
     Printable Resume Modal
     ------------------------------------------------------------------- */
  function renderResumeSheet() {
    const sheet = $('resume-sheet');
    if (!sheet) return;
    sheet.innerHTML = `
      <h3>${esc(DATA.profile.name)}</h3>
      <div class="cv-sub">${esc(DATA.profile.role)}</div>
      <div class="cv-contact">${esc(DATA.profile.location)} &bull; ${esc(DATA.profile.phone)} &bull; ${esc(DATA.profile.email)}</div>

      <h4>Professional Summary</h4>
      <p>${esc(DATA.profile.summary)}</p>

      <h4>Technical Skills</h4>
      <ul>
        ${DATA.skillGroups.map((g) => `<li><strong>${esc(g.title)}:</strong> ${esc(g.skills.join(', '))}</li>`).join('')}
      </ul>

      <h4>Selected Experience</h4>
      ${DATA.timeline
        .slice(0, 4)
        .map(
          (t) => `
        <div class="cv-role-head">${esc(t.role)} — ${esc(t.org)}<span>${esc(t.period)}</span></div>
        <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`
        )
        .join('')}

      <h4>Education &amp; Certifications</h4>
      <ul>
        <li><strong>ADO-E123:</strong> Adobe Experience Manager (AEM) Sites Developer Certification</li>
        <li><strong>B.Tech in Information Technology</strong> — Kerala University (2013 – 2017)</li>
      </ul>
    `;
  }

  function openResumeModal() {
    renderResumeSheet();
    $('resume-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeResumeModal() {
    $('resume-modal').hidden = true;
    document.body.style.overflow = '';
  }

  /* -------------------------------------------------------------------
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------- */
  const commands = [
    { label: 'Jump to Case Studies', group: 'Navigate', run: () => location.hash = '#work' },
    { label: 'Inspect: Rentokil Pest Management CRM', group: 'Case Study', run: () => openCaseDrawer('rentokil') },
    { label: 'Inspect: Novo Nordisk (React + AEM)', group: 'Case Study', run: () => openCaseDrawer('novo-nordisk') },
    { label: 'Inspect: Humana (React, Vue, Redux, Vuex)', group: 'Case Study', run: () => openCaseDrawer('humana') },
    { label: 'Jump to Architecture & Skills', group: 'Navigate', run: () => location.hash = '#architecture' },
    { label: 'Jump to Career Experience', group: 'Navigate', run: () => location.hash = '#experience' },
    { label: 'Jump to Contact', group: 'Navigate', run: () => location.hash = '#contact' },
    { label: 'Open Printable Resume Preview', group: 'Action', run: () => openResumeModal() },
    { label: 'Copy Email (veenusveena1995@gmail.com)', group: 'Action', run: () => copyText(DATA.profile.email, 'email') },
    { label: 'Copy Phone (+91-7994331966)', group: 'Action', run: () => copyText(DATA.profile.phone, 'phone') },
    { label: 'Toggle Dark / Light Theme', group: 'Theme', run: () => { const n = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; setTheme(n); toast(`Switched to ${n} mode`); } },
    { label: 'Accent: Cyan', group: 'Theme', run: () => setAccent('cyan') },
    { label: 'Accent: Indigo', group: 'Theme', run: () => setAccent('indigo') },
    { label: 'Accent: Emerald', group: 'Theme', run: () => setAccent('emerald') },
    { label: 'Accent: Rose', group: 'Theme', run: () => setAccent('rose') }
  ];

  let cmdIndex = 0;
  let cmdFiltered = commands;

  function renderCmdList() {
    const list = $('cmd-list');
    if (!list) return;
    if (!cmdFiltered.length) {
      list.innerHTML = `<div style="padding:18px;text-align:center;color:var(--muted);font-size:13.5px">No matching commands found.</div>`;
      return;
    }
    list.innerHTML = cmdFiltered
      .map(
        (c, i) => `
      <button type="button" class="cmd-item ${i === cmdIndex ? 'active' : ''}" role="option" aria-selected="${i === cmdIndex}" data-cmd="${i}">
        <span>${esc(c.label)}</span>
        <small>${esc(c.group)}</small>
      </button>`
      )
      .join('');
  }

  function openCmd() {
    $('cmd-modal').hidden = false;
    $('cmd-input').value = '';
    cmdFiltered = commands;
    cmdIndex = 0;
    renderCmdList();
    setTimeout(() => $('cmd-input').focus(), 20);
  }
  function closeCmd() {
    $('cmd-modal').hidden = true;
  }

  function initCmd() {
    $('open-cmd')?.addEventListener('click', openCmd);
    $('cmd-modal')?.addEventListener('click', (e) => {
      if (e.target === $('cmd-modal')) closeCmd();
    });
    $('cmd-input')?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      cmdFiltered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
      cmdIndex = 0;
      renderCmdList();
    });
    $('cmd-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmd]');
      if (!btn) return;
      const item = cmdFiltered[Number(btn.dataset.cmd)];
      closeCmd();
      item?.run();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if ($('cmd-modal').hidden) openCmd();
        else closeCmd();
        return;
      }
      if (e.key === 'Escape') {
        if (!$('cmd-modal').hidden) closeCmd();
        else if (!$('case-drawer').hidden) closeCaseDrawer();
        else if (!$('resume-modal').hidden) closeResumeModal();
        else setMobileMenu(false);
        return;
      }
      if (!$('cmd-modal').hidden) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          cmdIndex = (cmdIndex + 1) % Math.max(1, cmdFiltered.length);
          renderCmdList();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          cmdIndex = (cmdIndex - 1 + Math.max(1, cmdFiltered.length)) % Math.max(1, cmdFiltered.length);
          renderCmdList();
        } else if (e.key === 'Enter' && cmdFiltered[cmdIndex]) {
          e.preventDefault();
          const item = cmdFiltered[cmdIndex];
          closeCmd();
          item.run();
        }
      }
    });
  }

  /* -------------------------------------------------------------------
     Mobile Drawer, Scroll Progress, Scroll Spy & Reveal Observer
     ------------------------------------------------------------------- */
  function setMobileMenu(open) {
    const drawer = $('mobile-drawer');
    const btn = $('mobile-menu-btn');
    if (!drawer || !btn) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function initScrollAndNav() {
    const topbar = $('topbar');
    const progress = $('scroll-progress');
    const navLinks = $$('.nav-links a');
    const sections = ['work', 'architecture', 'experience', 'contact'].map((id) => $(id)).filter(Boolean);

    const onScroll = () => {
      const y = window.scrollY || 0;
      topbar?.classList.toggle('scrolled', y > 24);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;

      let current = '';
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.35) current = sec.id;
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === current));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    $('mobile-menu-btn')?.addEventListener('click', () => {
      setMobileMenu(!$('mobile-drawer').classList.contains('open'));
    });
    $$('#mobile-drawer a').forEach((a) => a.addEventListener('click', () => setMobileMenu(false)));

    if ('IntersectionObserver' in window) {
      const rev = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              rev.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      $$('.reveal').forEach((el) => rev.observe(el));
    } else {
      $$('.reveal').forEach((el) => el.classList.add('in'));
    }
  }

  /* -------------------------------------------------------------------
     Contact Form & Copy Actions
     ------------------------------------------------------------------- */
  function initContact() {
    let selectedTopic = 'Frontend / React Role';
    $$('.topic-row .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTopic = btn.dataset.topic;
        $$('.topic-row .chip').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    const msgEl = $('c-message');
    const countEl = $('msg-count');
    msgEl?.addEventListener('input', () => {
      if (countEl) countEl.textContent = `${msgEl.value.length} / 600`;
    });

    const buildBody = () =>
      `Hi Veenus,\n\nTopic: ${selectedTopic}\n\n${$('c-message').value.trim()}\n\nBest regards,\n${$('c-name').value.trim()} (${$('c-email').value.trim()})`;

    $('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('c-name').value.trim();
      const email = $('c-email').value.trim();
      const msg = $('c-message').value.trim();
      let ok = true;

      $('err-name').textContent = name ? '' : 'Please enter your name.';
      if (!name) ok = false;
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      $('err-email').textContent = emailOk ? '' : 'Please enter a valid email address.';
      if (!emailOk) ok = false;
      $('err-message').textContent = msg.length >= 10 ? '' : 'Please write at least 10 characters.';
      if (msg.length < 10) ok = false;

      if (!ok) {
        $('form-status').textContent = 'Please fix the highlighted fields.';
        return;
      }

      const subject = `${selectedTopic} — ${name}`;
      location.href = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;
      $('form-status').textContent = `Opening your email client for ${DATA.profile.email}. You can also copy the draft directly.`;
      toast('Email draft prepared!');
    });

    $('copy-draft-btn')?.addEventListener('click', () => {
      copyText(buildBody(), 'message draft');
    });

    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-copy]');
      if (!target) return;
      copyText(target.dataset.copy);
    });
  }

  /* -------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------- */
  function boot() {
    initTheme();
    initRoleRotator();
    renderStats();
    window.VEENA_LABS?.initLabs?.();
    initCases();
    initArchAndSkills();
    renderTimeline();
    initCmd();
    initScrollAndNav();
    initContact();

    ['open-resume-btn', 'footer-resume-btn', 'mobile-resume-btn'].forEach((id) => {
      $(id)?.addEventListener('click', () => {
        setMobileMenu(false);
        openResumeModal();
      });
    });
    $('close-resume-modal')?.addEventListener('click', closeResumeModal);
    $('print-resume-btn')?.addEventListener('click', () => window.print());
    $('resume-modal')?.addEventListener('click', (e) => {
      if (e.target === $('resume-modal')) closeResumeModal();
    });

    const yearEl = $('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
