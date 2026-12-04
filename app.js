/* Chem3D Atlas v2 — Search Index, Filters, KaTeX LaTeX, Electron Cloud, Sim Sliders, Periodic Table Modal & Ko-fi 20-Model Popup */
(function () {
  'use strict';

  const DATA = window.CHEM_ATLAS_DATA || [];
  const state = {
    cls: 'ALL', branch: 'ALL', type: 'ALL', chapter: 'ALL',
    query: '', onlyBookmarks: false, activeId: null,
    bookmarks: new Set(), filtered: [],
    viewCount: 0, ptableMode: 'block', selectedElZ: 6
  };

  try {
    const savedBm = JSON.parse(localStorage.getItem('chem3d_bookmarks') || '[]');
    if (Array.isArray(savedBm)) savedBm.forEach((id) => state.bookmarks.add(id));
    if (localStorage.getItem('chem3d_theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    state.viewCount = parseInt(localStorage.getItem('chem3d_view_count') || '0', 10) || 0;
  } catch (_) {}

  const searchIndex = new Map();
  DATA.forEach((item) => {
    const blob = [
      item.id, item.title, item.formula, item.chapter, item.branch,
      'class ' + item.cls, item.type, item.summary, item.equation || '',
      item.reagents || '', (item.tags || []).join(' '),
      (item.stats || []).map((s) => s.join(' ')).join(' '),
      (item.notes || []).join(' ')
    ].join(' ').toLowerCase();
    searchIndex.set(item.id, blob);
  });

  const els = {
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('sidebar-backdrop'),
    menuToggle: document.getElementById('menu-toggle'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    typeFilter: document.getElementById('type-filter'),
    chapterFilter: document.getElementById('chapter-filter'),
    resultCount: document.getElementById('result-count'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    conceptList: document.getElementById('concept-list'),
    bookmarkFilterBtn: document.getElementById('bookmark-filter-btn'),
    bookmarkCount: document.getElementById('bookmark-count'),
    themeToggle: document.getElementById('theme-toggle'),
    threeContainer: document.getElementById('three-container'),
    labelsLayer: document.getElementById('labels-layer'),
    hudTags: document.getElementById('hud-tags'),
    conceptTitle: document.getElementById('concept-title'),
    conceptFormula: document.getElementById('concept-formula'),
    btnBookmark: document.getElementById('btn-bookmark'),
    btnCloud: document.getElementById('btn-cloud'),
    btnAutorotate: document.getElementById('btn-autorotate'),
    btnLabels: document.getElementById('btn-labels'),
    btnStyle: document.getElementById('btn-style'),
    btnExtra: document.getElementById('btn-extra'),
    btnResetCam: document.getElementById('btn-reset-cam'),
    cloudLegend: document.getElementById('cloud-legend'),
    simBar: document.getElementById('sim-bar'),
    simTemp: document.getElementById('sim-temp'),
    simTempVal: document.getElementById('sim-temp-val'),
    simCatWrap: document.getElementById('sim-cat-wrap'),
    simCat: document.getElementById('sim-cat'),
    simCatVal: document.getElementById('sim-cat-val'),
    simReadout: document.getElementById('sim-readout'),
    mechBar: document.getElementById('mech-bar'),
    mechPrev: document.getElementById('mech-prev'),
    mechPlay: document.getElementById('mech-play'),
    mechNext: document.getElementById('mech-next'),
    mechSpeed: document.getElementById('mech-speed'),
    mechScrubber: document.getElementById('mech-scrubber'),
    mechStepLabel: document.getElementById('mech-step-label'),
    mechCaption: document.getElementById('mech-caption'),
    inspector: document.getElementById('inspector'),
    statsStrip: document.getElementById('stats-strip'),
    conceptSummary: document.getElementById('concept-summary'),
    reactionBlock: document.getElementById('reaction-block'),
    rxnEq: document.getElementById('rxn-eq'),
    rxnMeta: document.getElementById('rxn-meta'),
    stepsList: document.getElementById('steps-list'),
    examNotes: document.getElementById('exam-notes'),
    tagsBlock: document.getElementById('tags-block'),
    relatedBlock: document.getElementById('related-block'),
    relatedChips: document.getElementById('related-chips'),
    prevBtn: document.getElementById('prev-concept-btn'),
    nextBtn: document.getElementById('next-concept-btn'),
    posIndicator: document.getElementById('position-indicator'),
    ptableOpenBtn: document.getElementById('ptable-open-btn'),
    ptableModal: document.getElementById('ptable-modal'),
    ptableClose: document.getElementById('ptable-close'),
    ptableDetail: document.getElementById('ptable-detail'),
    ptableGrid: document.getElementById('ptable-grid'),
    kofiModal: document.getElementById('kofi-modal'),
    kofiMilestonePill: document.getElementById('kofi-milestone-pill'),
    kofiClose: document.getElementById('kofi-close'),
    kofiLater: document.getElementById('kofi-later')
  };

  const engine = new window.Chem3DEngine(els.threeContainer, els.labelsLayer);
  engine.darkMode = document.documentElement.getAttribute('data-theme') === 'dark';

  function renderLatex(targetEl) {
    if (typeof window.renderMathInElement === 'function' && targetEl) {
      try {
        window.renderMathInElement(targetEl, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (_) {}
    }
  }

  function saveBookmarks() {
    try { localStorage.setItem('chem3d_bookmarks', JSON.stringify(Array.from(state.bookmarks))); } catch (_) {}
    els.bookmarkCount.textContent = String(state.bookmarks.size);
  }

  function trackModelView() {
    state.viewCount += 1;
    try { localStorage.setItem('chem3d_view_count', String(state.viewCount)); } catch (_) {}
    if (state.viewCount > 0 && state.viewCount % 20 === 0) {
      els.kofiMilestonePill.textContent = `${state.viewCount} Models Explored`;
      els.kofiModal.classList.remove('hidden');
    }
  }

  function populateChapters() {
    const chapters = [], seen = new Set();
    DATA.forEach((item) => {
      if (state.cls !== 'ALL' && item.cls !== state.cls) return;
      if (state.branch !== 'ALL' && item.branch !== state.branch) return;
      const key = `${item.cls}|${item.chapter}`;
      if (!seen.has(key)) { seen.add(key); chapters.push({ cls: item.cls, chapter: item.chapter }); }
    });
    const prev = state.chapter;
    els.chapterFilter.innerHTML = '<option value="ALL">All Chapters</option>';
    chapters.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.chapter;
      opt.textContent = `Cl ${c.cls} · ${c.chapter}`;
      els.chapterFilter.appendChild(opt);
    });
    if (chapters.some((c) => c.chapter === prev)) els.chapterFilter.value = prev;
    else { state.chapter = 'ALL'; els.chapterFilter.value = 'ALL'; }
  }

  function applyFilters() {
    const qTokens = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    state.filtered = DATA.filter((item) => {
      if (state.cls !== 'ALL' && item.cls !== state.cls) return false;
      if (state.branch !== 'ALL' && item.branch !== state.branch) return false;
      if (state.type !== 'ALL' && item.type !== state.type) return false;
      if (state.chapter !== 'ALL' && item.chapter !== state.chapter) return false;
      if (state.onlyBookmarks && !state.bookmarks.has(item.id)) return false;
      if (qTokens.length > 0) {
        const blob = searchIndex.get(item.id) || '';
        for (let i = 0; i < qTokens.length; i++) if (!blob.includes(qTokens[i])) return false;
      }
      return true;
    });
    const hasFilter = state.cls !== 'ALL' || state.branch !== 'ALL' || state.type !== 'ALL' || state.chapter !== 'ALL' || state.query.trim() !== '' || state.onlyBookmarks;
    els.resetFiltersBtn.classList.toggle('hidden', !hasFilter);
    els.resultCount.textContent = `Showing ${state.filtered.length} of ${DATA.length}`;
    renderSidebarList();
    updateNavButtons();
  }

  function renderSidebarList() {
    els.conceptList.innerHTML = '';
    if (!state.filtered.length) {
      els.conceptList.innerHTML = '<div class="empty-state">No chemistry concepts match your filters.</div>';
      return;
    }
    const groups = new Map();
    state.filtered.forEach((item) => {
      const gKey = `Class ${item.cls} · ${item.branch} · ${item.chapter}`;
      if (!groups.has(gKey)) groups.set(gKey, []);
      groups.get(gKey).push(item);
    });
    const frag = document.createDocumentFragment();
    groups.forEach((items, gTitle) => {
      const gh = document.createElement('div');
      gh.className = 'group-header';
      gh.innerHTML = `<span>${gTitle}</span><span>${items.length}</span>`;
      frag.appendChild(gh);
      items.forEach((item) => {
        const btn = document.createElement('button');
        btn.className = 'concept-item' + (item.id === state.activeId ? ' active' : '');
        btn.dataset.id = item.id;
        const mechBadge = item.type === 'mechanism' ? '<span class="tag-pill tag-mech">MECH</span>' : '';
        const cleanFormula = (item.formula || item.chapter).replace(/\$|\\text\{|\}|\\;|\\quad/g, '');
        btn.innerHTML = `
          <div class="item-main">
            <div class="item-title">${item.title}</div>
            <div class="item-sub">${cleanFormula}</div>
          </div>
          <div class="item-badges">${mechBadge}<span class="tag-pill tag-${item.branch}">${item.branch}</span></div>
        `;
        btn.addEventListener('click', () => {
          selectConcept(item.id, true, true);
          closeMobileSidebar();
        });
        frag.appendChild(btn);
      });
    });
    els.conceptList.appendChild(frag);
  }

  function updateSimReadout(simType) {
    const T = engine.simParams.temp;
    const cat = engine.simParams.catalyst;
    const vRatio = Math.sqrt(T / 300).toFixed(2);
    if (simType === 'pes_catalyst') {
      els.simReadout.textContent = `Ea lowered by ${Math.round(cat * 0.55)}% · T = ${T} K`;
    } else {
      els.simReadout.textContent = `v_rms = ${vRatio}× (vs 300 K) · KE = ${((T / 300) * 3.74).toFixed(2)} kJ/mol`;
    }
  }

  function updateMechUI(progress) {
    const ms = engine.mechState;
    if (!ms.stages || !ms.stages.length) return;
    const idx = Math.round(progress);
    const st = ms.stages[Math.min(idx, ms.stages.length - 1)];
    els.mechScrubber.value = String(progress.toFixed(2));
    els.mechStepLabel.textContent = `Step ${idx + 1}/${ms.stages.length}: ${st.label || ''}`;
    els.mechCaption.textContent = st.caption || '';
    els.mechPlay.textContent = ms.playing ? 'Pause' : 'Play';
  }
  engine.onMechTick = updateMechUI;

  function selectConcept(id, pushHash = false, countView = false) {
    const item = DATA.find((x) => x.id === id) || DATA[0];
    if (!item) return;
    const changed = state.activeId !== item.id;
    state.activeId = item.id;
    if (pushHash) { try { history.replaceState(null, '', '#' + item.id); } catch (_) {} }
    if (countView && changed) trackModelView();

    els.conceptList.querySelectorAll('.concept-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === item.id);
    });

    const typeLabel = {
      molecule: '3D Molecule', mechanism: 'Animated Mechanism', orbital: 'Orbital / Quantum',
      lattice: 'Crystal Lattice', complex: 'Coordination', pc_model: 'Physical 3D'
    }[item.type] || item.type;

    els.hudTags.innerHTML = `
      <span class="tag-pill tag-cls">Class ${item.cls}</span>
      <span class="tag-pill tag-${item.branch}">${item.branch}</span>
      <span class="tag-pill tag-cls">${item.chapter}</span>
      <span class="tag-pill ${item.type === 'mechanism' ? 'tag-mech' : 'tag-cls'}">${typeLabel}</span>
    `;
    els.conceptTitle.textContent = item.title;
    els.conceptFormula.textContent = item.formula || '';
    els.btnBookmark.classList.toggle('active', state.bookmarks.has(item.id));

    // Electron cloud capability & default state
    const orbitalType = (item.scene || {}).orbitalType || '';
    const canCloud = item.type === 'molecule' || item.type === 'complex' ||
      (item.type === 'orbital' && ['1s','2s','2px','2py','2pz','3dxy','3dyz','3dxz','3dx2y2','3dz2','4fz3'].includes(orbitalType));
    engine.cloudMode = Boolean(item.scene && item.scene.defaultCloud);
    els.btnCloud.classList.toggle('hidden', !canCloud);
    els.btnCloud.classList.toggle('active', engine.cloudMode);
    els.cloudLegend.classList.toggle('hidden', !(canCloud && engine.cloudMode && item.type !== 'orbital'));

    engine.extraMode = false;
    engine.loadConcept(item);

    const hasLP = item.scene && (item.scene.lonePairs || item.scene.builder === 'vsepr');
    els.btnExtra.classList.toggle('hidden', !hasLP);
    els.btnExtra.textContent = 'Hide LP';
    els.btnExtra.classList.remove('active');

    // Interactive Sim Bar (for dynamic PC models)
    const simType = (item.scene || {}).simType || '';
    const interactiveSims = ['gas_box','equilibrium_box','le_chatelier','collision_theory','entropy_diffusion','maxwell_boltzmann','arrhenius_3d','vdw_surface','pes_catalyst','first_order_3d'];
    if (item.type === 'pc_model' && interactiveSims.includes(simType)) {
      els.simBar.classList.remove('hidden');
      els.simCatWrap.classList.toggle('hidden', simType !== 'pes_catalyst');
      updateSimReadout(simType);
    } else {
      els.simBar.classList.add('hidden');
    }

    // Mechanism Bar
    if (item.type === 'mechanism' && item.scene && item.scene.stages) {
      els.mechBar.classList.remove('hidden');
      els.mechScrubber.max = String(item.scene.stages.length - 1);
      els.mechScrubber.value = '0';
      updateMechUI(0);
    } else {
      els.mechBar.classList.add('hidden');
    }

    // Inspector content
    els.statsStrip.innerHTML = (item.stats || []).map(([k, v]) => `
      <div class="stat-box"><div class="stat-label">${k}</div><div class="stat-val">${v}</div></div>
    `).join('');
    els.conceptSummary.textContent = item.summary || '';

    if (item.equation || item.reagents) {
      els.reactionBlock.classList.remove('hidden');
      els.rxnEq.textContent = item.equation || '';
      els.rxnMeta.textContent = item.reagents ? `Reagents / Conditions: ${item.reagents}` : '';
    } else {
      els.reactionBlock.classList.add('hidden');
    }

    if (item.steps && item.steps.length) {
      els.stepsList.classList.remove('hidden');
      els.stepsList.innerHTML = item.steps.map((s) => `<li>${s}</li>`).join('');
    } else {
      els.stepsList.classList.add('hidden');
    }

    els.examNotes.innerHTML = (item.notes || []).map((n) => `<li>${n}</li>`).join('');
    els.tagsBlock.innerHTML = (item.tags || []).slice(0, 8).map((t) => `<span class="kw-tag">#${t}</span>`).join('');

    const rels = (item.related || []).map((rid) => DATA.find((x) => x.id === rid)).filter(Boolean);
    if (rels.length) {
      els.relatedBlock.classList.remove('hidden');
      els.relatedChips.innerHTML = '';
      rels.forEach((r) => {
        const b = document.createElement('button');
        b.className = 'rel-chip';
        b.textContent = r.title;
        b.addEventListener('click', () => selectConcept(r.id, true, true));
        els.relatedChips.appendChild(b);
      });
    } else {
      els.relatedBlock.classList.add('hidden');
    }

    renderLatex(els.conceptFormula);
    renderLatex(els.inspector);
    updateNavButtons();
  }

  function updateNavButtons() {
    const idx = state.filtered.findIndex((x) => x.id === state.activeId);
    els.prevBtn.disabled = idx <= 0;
    els.nextBtn.disabled = idx < 0 || idx >= state.filtered.length - 1;
    els.posIndicator.textContent = idx >= 0 ? `${idx + 1} / ${state.filtered.length}` : `${state.filtered.length} items`;
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove('open');
    els.backdrop.classList.add('hidden');
  }

  /* ---------- Interactive 118-Element Periodic Table ---------- */
  const PTABLE = window.PERIODIC_ELEMENTS || [];
  function renderPeriodicTable() {
    els.ptableGrid.innerHTML = '';
    const mode = state.ptableMode;
    PTABLE.forEach((el) => {
      const [z, sym, name, mass, grp, per, blk, en, rad, ie] = el;
      const cell = document.createElement('button');
      cell.className = 'pt-cell' + (z === state.selectedElZ ? ' selected' : '');
      cell.style.gridColumn = String(grp);
      cell.style.gridRow = String(per);
      if (mode === 'block') {
        cell.classList.add('blk-' + blk);
      } else {
        let ratio = 0;
        if (mode === 'en') ratio = en > 0 ? en / 4.0 : 0;
        else if (mode === 'radius') ratio = Math.min(1, rad / 300);
        else if (mode === 'ie') ratio = Math.min(1, ie / 2400);
        const hue = mode === 'radius' ? (220 - ratio * 190) : (210 - ratio * 180);
        cell.style.background = ratio > 0 ? `hsla(${hue}, 78%, 52%, 0.24)` : 'var(--bg-subtle)';
      }
      const subVal = mode === 'en' ? (en || '—') : (mode === 'radius' ? `${rad}` : (mode === 'ie' ? `${ie}` : name));
      cell.innerHTML = `<span class="pt-num">${z}</span><span class="pt-sym">${sym}</span><span class="pt-name">${subVal}</span>`;
      cell.addEventListener('click', () => {
        state.selectedElZ = z;
        renderPeriodicDetail(el);
        renderPeriodicTable();
      });
      els.ptableGrid.appendChild(cell);
    });
  }

  function renderPeriodicDetail(el) {
    const [z, sym, name, mass, grp, per, blk, en, rad, ie, cfg] = el;
    els.ptableDetail.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;">
        <div class="pt-el-badge blk-${blk}">${sym}</div>
        <div>
          <div style="font-weight:700;font-size:15px;">${z}. ${name}</div>
          <div style="font-size:12px;color:var(--text-muted);font-family:var(--font-mono);">${cfg}</div>
        </div>
      </div>
      <div class="pt-meta-grid">
        <div class="pt-meta-item"><span>Atomic Mass</span><strong>${mass} u</strong></div>
        <div class="pt-meta-item"><span>Block</span><strong>${blk}-block</strong></div>
        <div class="pt-meta-item"><span>Electronegativity</span><strong>${en || 'N/A'}</strong></div>
        <div class="pt-meta-item"><span>Atomic Radius</span><strong>${rad} pm</strong></div>
        <div class="pt-meta-item"><span>1st IE</span><strong>${ie} kJ/mol</strong></div>
      </div>
      <button id="pt-search-el" class="nav-jump-btn">Search "${name}" Models &rarr;</button>
    `;
    const btn = document.getElementById('pt-search-el');
    if (btn) {
      btn.addEventListener('click', () => {
        els.ptableModal.classList.add('hidden');
        els.searchInput.value = sym;
        state.query = sym;
        els.searchClear.classList.remove('hidden');
        applyFilters();
        if (state.filtered.length) selectConcept(state.filtered[0].id, true, true);
      });
    }
  }

  els.ptableOpenBtn.addEventListener('click', () => {
    els.ptableModal.classList.remove('hidden');
    const cur = PTABLE.find((e) => e[0] === state.selectedElZ) || PTABLE[5];
    if (cur) renderPeriodicDetail(cur);
    renderPeriodicTable();
  });
  els.ptableClose.addEventListener('click', () => els.ptableModal.classList.add('hidden'));
  els.ptableModal.addEventListener('click', (e) => { if (e.target === els.ptableModal) els.ptableModal.classList.add('hidden'); });
  document.querySelectorAll('[data-pmode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.ptableMode = b.dataset.pmode;
      document.querySelectorAll('[data-pmode]').forEach((x) => x.classList.toggle('active', x.dataset.pmode === state.ptableMode));
      renderPeriodicTable();
    });
  });

  // Ko-fi & UPI / GPay modal handlers (QR only shown on click)
  const footerGpayBtn = document.getElementById('footer-gpay-btn');
  const upiModal = document.getElementById('upi-modal');
  const upiClose = document.getElementById('upi-close');
  const popupGpayToggle = document.getElementById('popup-gpay-toggle');
  const popupUpiQrBox = document.getElementById('popup-upi-qr-box');

  const closeKofiModal = () => {
    closeKofiModal(); if (upiModal) upiModal.classList.add('hidden');
    if (popupUpiQrBox) popupUpiQrBox.classList.add('hidden');
  };
  els.kofiClose.addEventListener('click', closeKofiModal);
  els.kofiLater.addEventListener('click', closeKofiModal);
  els.kofiModal.addEventListener('click', (e) => { if (e.target === els.kofiModal) closeKofiModal(); });

  if (popupGpayToggle && popupUpiQrBox) {
    popupGpayToggle.addEventListener('click', () => {
      popupUpiQrBox.classList.toggle('hidden');
    });
  }
  if (footerGpayBtn && upiModal) {
    footerGpayBtn.addEventListener('click', () => upiModal.classList.remove('hidden'));
  }
  if (upiClose && upiModal) {
    upiClose.addEventListener('click', () => upiModal.classList.add('hidden'));
    upiModal.addEventListener('click', (e) => { if (e.target === upiModal) upiModal.classList.add('hidden'); });
  }
  document.querySelectorAll('[data-copy-upi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy-upi') || 'sivasachin022@oksbi';
      const done = () => {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = val; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta); done();
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = val; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta); done();
      }
    });
  });

  // Events
  els.menuToggle.addEventListener('click', () => {
    const open = els.sidebar.classList.toggle('open');
    els.backdrop.classList.toggle('hidden', !open);
  });
  els.backdrop.addEventListener('click', closeMobileSidebar);

  els.searchInput.addEventListener('input', () => {
    state.query = els.searchInput.value;
    els.searchClear.classList.toggle('hidden', !state.query);
    applyFilters();
  });
  els.searchClear.addEventListener('click', () => {
    els.searchInput.value = ''; state.query = ''; els.searchClear.classList.add('hidden');
    applyFilters(); els.searchInput.focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== els.searchInput) { e.preventDefault(); els.searchInput.focus(); }
    else if (e.key === 'Escape') {
      els.ptableModal.classList.add('hidden');
      els.kofiModal.classList.add('hidden');
      if (document.activeElement === els.searchInput) els.searchInput.blur();
    }
  });

  function setBranch(b) {
    state.branch = b;
    document.querySelectorAll('[data-branch]').forEach((el) => el.classList.toggle('active', el.dataset.branch === b));
    populateChapters(); applyFilters();
  }
  document.querySelectorAll('[data-branch]').forEach((btn) => btn.addEventListener('click', () => setBranch(btn.dataset.branch)));
  document.querySelectorAll('[data-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cls = btn.dataset.class;
      document.querySelectorAll('[data-class]').forEach((el) => el.classList.toggle('active', el.dataset.class === state.cls));
      populateChapters(); applyFilters();
    });
  });

  els.typeFilter.addEventListener('change', () => { state.type = els.typeFilter.value; applyFilters(); });
  els.chapterFilter.addEventListener('change', () => { state.chapter = els.chapterFilter.value; applyFilters(); });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.cls = 'ALL'; state.branch = 'ALL'; state.type = 'ALL'; state.chapter = 'ALL';
    state.query = ''; state.onlyBookmarks = false;
    els.searchInput.value = ''; els.searchClear.classList.add('hidden');
    els.typeFilter.value = 'ALL'; els.bookmarkFilterBtn.classList.remove('active');
    document.querySelectorAll('[data-class]').forEach((el) => el.classList.toggle('active', el.dataset.class === 'ALL'));
    document.querySelectorAll('[data-branch]').forEach((el) => el.classList.toggle('active', el.dataset.branch === 'ALL'));
    populateChapters(); applyFilters();
  });

  els.btnBookmark.addEventListener('click', () => {
    if (!state.activeId) return;
    if (state.bookmarks.has(state.activeId)) state.bookmarks.delete(state.activeId);
    else state.bookmarks.add(state.activeId);
    els.btnBookmark.classList.toggle('active', state.bookmarks.has(state.activeId));
    saveBookmarks();
    if (state.onlyBookmarks) applyFilters();
  });
  els.bookmarkFilterBtn.addEventListener('click', () => {
    state.onlyBookmarks = !state.onlyBookmarks;
    els.bookmarkFilterBtn.classList.toggle('active', state.onlyBookmarks);
    applyFilters();
  });

  els.themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('chem3d_theme', 'light'); } catch (_) {}
      engine.setTheme(false);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('chem3d_theme', 'dark'); } catch (_) {}
      engine.setTheme(true);
    }
  });

  // HUD Controls
  els.btnCloud.addEventListener('click', () => {
    engine.cloudMode = !engine.cloudMode;
    els.btnCloud.classList.toggle('active', engine.cloudMode);
    if (engine.currentSpec) {
      els.cloudLegend.classList.toggle('hidden', !(engine.cloudMode && engine.currentSpec.type !== 'orbital'));
      engine.loadConcept(engine.currentSpec, true);
    }
  });
  els.btnAutorotate.addEventListener('click', () => {
    engine.autoRotate = !engine.autoRotate;
    els.btnAutorotate.classList.toggle('active', engine.autoRotate);
  });
  els.btnLabels.addEventListener('click', () => {
    engine.showLabels = !engine.showLabels;
    els.btnLabels.classList.toggle('active', engine.showLabels);
  });
  const styles = ['ball-stick', 'spacefill', 'wireframe'];
  const styleLabels = { 'ball-stick': 'Ball-Stick', spacefill: 'Spacefill', wireframe: 'Wireframe' };
  els.btnStyle.addEventListener('click', () => {
    const next = styles[(styles.indexOf(engine.styleMode) + 1) % styles.length];
    engine.styleMode = next;
    els.btnStyle.textContent = styleLabels[next];
    if (engine.currentSpec) engine.loadConcept(engine.currentSpec, true);
  });
  els.btnExtra.addEventListener('click', () => {
    engine.extraMode = !engine.extraMode;
    els.btnExtra.classList.toggle('active', engine.extraMode);
    els.btnExtra.textContent = engine.extraMode ? 'Show LP' : 'Hide LP';
    if (engine.currentSpec) engine.loadConcept(engine.currentSpec, true);
  });
  els.btnResetCam.addEventListener('click', () => engine.resetCamera());

  // Interactive Sim Sliders
  els.simTemp.addEventListener('input', () => {
    const v = parseInt(els.simTemp.value, 10);
    els.simTempVal.textContent = `${v} K`;
    engine.setSimParams({ temp: v });
    if (engine.currentSpec) updateSimReadout((engine.currentSpec.scene || {}).simType);
  });
  els.simCat.addEventListener('input', () => {
    const v = parseInt(els.simCat.value, 10);
    els.simCatVal.textContent = `${v}%`;
    engine.setSimParams({ catalyst: v });
    if (engine.currentSpec) updateSimReadout((engine.currentSpec.scene || {}).simType);
  });

  // Mechanism controls
  els.mechPlay.addEventListener('click', () => {
    engine.mechState.playing = !engine.mechState.playing;
    els.mechPlay.textContent = engine.mechState.playing ? 'Pause' : 'Play';
  });
  els.mechPrev.addEventListener('click', () => {
    engine.mechState.playing = false;
    const prev = Math.max(0, Math.round(engine.mechState.progress) - 1);
    engine.setMechanismProgress(prev); updateMechUI(prev);
  });
  els.mechNext.addEventListener('click', () => {
    engine.mechState.playing = false;
    const max = (engine.mechState.stages ? engine.mechState.stages.length - 1 : 0);
    const next = Math.min(max, Math.round(engine.mechState.progress) + 1);
    engine.setMechanismProgress(next); updateMechUI(next);
  });
  const speeds = [0.5, 1.0, 2.0];
  els.mechSpeed.addEventListener('click', () => {
    const next = speeds[(speeds.indexOf(engine.simParams.speed) + 1) % speeds.length];
    engine.simParams.speed = next;
    els.mechSpeed.textContent = `${next}×`;
  });
  els.mechScrubber.addEventListener('input', () => {
    engine.mechState.playing = false;
    const val = parseFloat(els.mechScrubber.value);
    engine.setMechanismProgress(val); updateMechUI(val);
  });

  els.prevBtn.addEventListener('click', () => {
    const idx = state.filtered.findIndex((x) => x.id === state.activeId);
    if (idx > 0) selectConcept(state.filtered[idx - 1].id, true, true);
  });
  els.nextBtn.addEventListener('click', () => {
    const idx = state.filtered.findIndex((x) => x.id === state.activeId);
    if (idx >= 0 && idx < state.filtered.length - 1) selectConcept(state.filtered[idx + 1].id, true, true);
  });

  // Init
  saveBookmarks();
  populateChapters();
  applyFilters();
  const initialHash = (window.location.hash || '').replace(/^#/, '');
  const startItem = DATA.find((x) => x.id === initialHash) || DATA.find((x) => x.id === 'sn2-mechanism') || DATA[0];
  if (startItem) selectConcept(startItem.id, false, false);

  // Re-run KaTeX once defer script loads
  window.addEventListener('load', () => {
    renderLatex(els.conceptFormula);
    renderLatex(els.inspector);
  });
})();
