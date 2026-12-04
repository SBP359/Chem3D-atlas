/* Chem3D Atlas — Indexing, Instant Search, Filtering, URL Hash Routing, Mechanism Player, Bookmarks */
(function () {
  'use strict';

  const DATA = window.CHEM_ATLAS_DATA || [];
  const state = {
    cls: 'ALL',
    branch: 'ALL',
    type: 'ALL',
    chapter: 'ALL',
    query: '',
    onlyBookmarks: false,
    activeId: null,
    bookmarks: new Set(),
    filtered: []
  };

  // Load persisted bookmarks & theme safely
  try {
    const savedBm = JSON.parse(localStorage.getItem('chem3d_bookmarks') || '[]');
    if (Array.isArray(savedBm)) savedBm.forEach((id) => state.bookmarks.add(id));
    if (localStorage.getItem('chem3d_theme') === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (_) {}

  // Precompute normalized search index string for O(n) instant filtering (<2ms for 250+ items)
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

  // DOM refs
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
    btnAutorotate: document.getElementById('btn-autorotate'),
    btnLabels: document.getElementById('btn-labels'),
    btnStyle: document.getElementById('btn-style'),
    btnExtra: document.getElementById('btn-extra'),
    btnResetCam: document.getElementById('btn-reset-cam'),
    mechBar: document.getElementById('mech-bar'),
    mechPrev: document.getElementById('mech-prev'),
    mechPlay: document.getElementById('mech-play'),
    mechNext: document.getElementById('mech-next'),
    mechScrubber: document.getElementById('mech-scrubber'),
    mechStepLabel: document.getElementById('mech-step-label'),
    mechCaption: document.getElementById('mech-caption'),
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
    posIndicator: document.getElementById('position-indicator')
  };

  const engine = new window.Chem3DEngine(els.threeContainer, els.labelsLayer);
  engine.darkMode = document.documentElement.getAttribute('data-theme') === 'dark';

  function saveBookmarks() {
    try { localStorage.setItem('chem3d_bookmarks', JSON.stringify(Array.from(state.bookmarks))); } catch (_) {}
    els.bookmarkCount.textContent = String(state.bookmarks.size);
  }

  function populateChapters() {
    const chapters = [];
    const seen = new Set();
    DATA.forEach((item) => {
      if (state.cls !== 'ALL' && item.cls !== state.cls) return;
      if (state.branch !== 'ALL' && item.branch !== state.branch) return;
      const key = `${item.cls}|${item.chapter}`;
      if (!seen.has(key)) {
        seen.add(key);
        chapters.push({ cls: item.cls, chapter: item.chapter });
      }
    });
    const prev = state.chapter;
    els.chapterFilter.innerHTML = '<option value="ALL">All Chapters</option>';
    chapters.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.chapter;
      opt.textContent = `Cl ${c.cls} · ${c.chapter}`;
      els.chapterFilter.appendChild(opt);
    });
    if (chapters.some((c) => c.chapter === prev)) {
      els.chapterFilter.value = prev;
    } else {
      state.chapter = 'ALL';
      els.chapterFilter.value = 'ALL';
    }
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
        for (let i = 0; i < qTokens.length; i++) {
          if (!blob.includes(qTokens[i])) return false;
        }
      }
      return true;
    });

    const hasActiveFilter = state.cls !== 'ALL' || state.branch !== 'ALL' || state.type !== 'ALL' || state.chapter !== 'ALL' || state.query.trim() !== '' || state.onlyBookmarks;
    els.resetFiltersBtn.classList.toggle('hidden', !hasActiveFilter);
    els.resultCount.textContent = `Showing ${state.filtered.length} of ${DATA.length}`;
    renderSidebarList();
    updateNavButtons();
  }

  function renderSidebarList() {
    els.conceptList.innerHTML = '';
    if (!state.filtered.length) {
      els.conceptList.innerHTML = '<div class="empty-state">No chemistry concepts match your current filters.</div>';
      return;
    }

    // Group by Class + Branch + Chapter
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
        btn.innerHTML = `
          <div class="item-main">
            <div class="item-title">${item.title}</div>
            <div class="item-sub">${item.formula || item.chapter}</div>
          </div>
          <div class="item-badges">
            ${mechBadge}
            <span class="tag-pill tag-${item.branch}">${item.branch}</span>
          </div>
        `;
        btn.addEventListener('click', () => {
          selectConcept(item.id, true);
          closeMobileSidebar();
        });
        frag.appendChild(btn);
      });
    });
    els.conceptList.appendChild(frag);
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

  function selectConcept(id, pushHash = false) {
    const item = DATA.find((x) => x.id === id) || DATA[0];
    if (!item) return;
    state.activeId = item.id;
    if (pushHash) {
      try { history.replaceState(null, '', '#' + item.id); } catch (_) {}
    }

    // Highlight active in sidebar
    els.conceptList.querySelectorAll('.concept-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === item.id);
    });

    // HUD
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

    // Load 3D
    engine.extraMode = false;
    engine.loadConcept(item);

    // Extra toggle button (Lone pairs toggle for VSEPR/molecules that have LPs)
    const hasLP = item.scene && (item.scene.lonePairs || (item.scene.builder === 'vsepr'));
    els.btnExtra.classList.toggle('hidden', !hasLP);
    els.btnExtra.textContent = 'Hide LP';
    els.btnExtra.classList.remove('active');

    // Mechanism Bar
    if (item.type === 'mechanism' && item.scene && item.scene.stages) {
      els.mechBar.classList.remove('hidden');
      els.mechScrubber.max = String(item.scene.stages.length - 1);
      els.mechScrubber.value = '0';
      updateMechUI(0);
    } else {
      els.mechBar.classList.add('hidden');
    }

    // Stats strip
    els.statsStrip.innerHTML = (item.stats || []).map(([k, v]) => `
      <div class="stat-box">
        <div class="stat-label">${k}</div>
        <div class="stat-val">${v}</div>
      </div>
    `).join('');

    // Summary & Reaction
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

    // Notes
    els.examNotes.innerHTML = (item.notes || []).map((n) => `<li>${n}</li>`).join('');
    els.tagsBlock.innerHTML = (item.tags || []).slice(0, 8).map((t) => `<span class="kw-tag">#${t}</span>`).join('');

    // Related
    const rels = (item.related || []).map((rid) => DATA.find((x) => x.id === rid)).filter(Boolean);
    if (rels.length) {
      els.relatedBlock.classList.remove('hidden');
      els.relatedChips.innerHTML = '';
      rels.forEach((r) => {
        const b = document.createElement('button');
        b.className = 'rel-chip';
        b.textContent = r.title;
        b.addEventListener('click', () => selectConcept(r.id, true));
        els.relatedChips.appendChild(b);
      });
    } else {
      els.relatedBlock.classList.add('hidden');
    }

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

  // Event bindings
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
    els.searchInput.value = '';
    state.query = '';
    els.searchClear.classList.add('hidden');
    applyFilters();
    els.searchInput.focus();
  });

  // Keyboard shortcuts: '/' to focus search, Esc to clear
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== els.searchInput) {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === els.searchInput) {
      els.searchInput.blur();
    }
  });

  // Branch filter pills (both desktop & mobile)
  function setBranch(b) {
    state.branch = b;
    document.querySelectorAll('[data-branch]').forEach((el) => {
      el.classList.toggle('active', el.dataset.branch === b);
    });
    populateChapters();
    applyFilters();
  }
  document.querySelectorAll('[data-branch]').forEach((btn) => {
    btn.addEventListener('click', () => setBranch(btn.dataset.branch));
  });

  // Class filter
  document.querySelectorAll('[data-class]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cls = btn.dataset.class;
      document.querySelectorAll('[data-class]').forEach((el) => el.classList.toggle('active', el.dataset.class === state.cls));
      populateChapters();
      applyFilters();
    });
  });

  els.typeFilter.addEventListener('change', () => { state.type = els.typeFilter.value; applyFilters(); });
  els.chapterFilter.addEventListener('change', () => { state.chapter = els.chapterFilter.value; applyFilters(); });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.cls = 'ALL'; state.branch = 'ALL'; state.type = 'ALL'; state.chapter = 'ALL';
    state.query = ''; state.onlyBookmarks = false;
    els.searchInput.value = ''; els.searchClear.classList.add('hidden');
    els.typeFilter.value = 'ALL';
    els.bookmarkFilterBtn.classList.remove('active');
    document.querySelectorAll('[data-class]').forEach((el) => el.classList.toggle('active', el.dataset.class === 'ALL'));
    document.querySelectorAll('[data-branch]').forEach((el) => el.classList.toggle('active', el.dataset.branch === 'ALL'));
    populateChapters();
    applyFilters();
  });

  // Bookmarks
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

  // Theme toggle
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

  // Viewport HUD buttons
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

  // Mechanism controls
  els.mechPlay.addEventListener('click', () => {
    engine.mechState.playing = !engine.mechState.playing;
    els.mechPlay.textContent = engine.mechState.playing ? 'Pause' : 'Play';
  });
  els.mechPrev.addEventListener('click', () => {
    engine.mechState.playing = false;
    const prev = Math.max(0, Math.round(engine.mechState.progress) - 1);
    engine.setMechanismProgress(prev);
    updateMechUI(prev);
  });
  els.mechNext.addEventListener('click', () => {
    engine.mechState.playing = false;
    const max = (engine.mechState.stages ? engine.mechState.stages.length - 1 : 0);
    const next = Math.min(max, Math.round(engine.mechState.progress) + 1);
    engine.setMechanismProgress(next);
    updateMechUI(next);
  });
  els.mechScrubber.addEventListener('input', () => {
    engine.mechState.playing = false;
    const val = parseFloat(els.mechScrubber.value);
    engine.setMechanismProgress(val);
    updateMechUI(val);
  });

  // Prev/Next Concept
  els.prevBtn.addEventListener('click', () => {
    const idx = state.filtered.findIndex((x) => x.id === state.activeId);
    if (idx > 0) selectConcept(state.filtered[idx - 1].id, true);
  });
  els.nextBtn.addEventListener('click', () => {
    const idx = state.filtered.findIndex((x) => x.id === state.activeId);
    if (idx >= 0 && idx < state.filtered.length - 1) selectConcept(state.filtered[idx + 1].id, true);
  });

  // Init
  saveBookmarks();
  populateChapters();
  applyFilters();

  const initialHash = (window.location.hash || '').replace(/^#/, '');
  const startItem = DATA.find((x) => x.id === initialHash) || DATA.find((x) => x.id === 'sn2-mechanism') || DATA[0];
  if (startItem) selectConcept(startItem.id, false);
})();
