/* Chem3D Atlas Studio Workbench Controller — Synchronous KaTeX + Stacked Fractions, Dark 3D Stage, Docked Lab Panel, Periodic Table, Ko-fi & Support via UPI */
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
    simBarTitle: document.getElementById('sim-bar-title'),
    dynamicControls: document.getElementById('dynamic-controls'),
    simReadout: document.getElementById('sim-readout'),
    mechBar: document.getElementById('mech-bar'),
    mechPrev: document.getElementById('mech-prev'),
    mechPlay: document.getElementById('mech-play'),
    mechNext: document.getElementById('mech-next'),
    mechSpeed: document.getElementById('mech-speed'),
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
    kofiLater: document.getElementById('kofi-later'),
    popupGpayToggle: document.getElementById('popup-gpay-toggle'),
    popupUpiQrBox: document.getElementById('popup-upi-qr-box'),
    footerGpayBtn: document.getElementById('footer-gpay-btn'),
    upiModal: document.getElementById('upi-modal'),
    upiClose: document.getElementById('upi-close')
  };

  function texToStackedHTML(tex) {
    let s = tex;
    const readGroup = (str, start) => {
      if (str[start] !== '{') return [str[start] || '', start + 1];
      let d = 0, i = start;
      for (; i < str.length; i++) {
        if (str[i] === '{') d++;
        else if (str[i] === '}') { d--; if (d === 0) return [str.slice(start + 1, i), i + 1]; }
      }
      return [str.slice(start + 1), str.length];
    };
    const expandCmd = (str, cmd, fn) => {
      let out = '', i = 0;
      while (i < str.length) {
        const idx = str.indexOf(cmd, i);
        if (idx === -1) { out += str.slice(i); break; }
        out += str.slice(i, idx);
        let p = idx + cmd.length;
        while (str[p] === ' ') p++;
        if (cmd === '\\frac') {
          const [num, p1] = readGroup(str, p);
          const [den, p2] = readGroup(str, p1);
          out += fn(texToStackedHTML(num), texToStackedHTML(den));
          i = p2;
        } else {
          const [arg, p1] = readGroup(str, p);
          out += fn(texToStackedHTML(arg));
          i = p1;
        }
      }
      return out;
    };
    s = expandCmd(s, '\\frac', (n, d) => `<span class="mfrac"><span class="mnum">${n}</span><span class="mden">${d}</span></span>`);
    s = expandCmd(s, '\\sqrt', (a) => `<span class="msqrt">√<span class="msqrt-rad">${a}</span></span>`);
    s = expandCmd(s, '\\text', (a) => `<span class="mrm">${a}</span>`);
    s = expandCmd(s, '\\mathrm', (a) => `<span class="mrm">${a}</span>`);
    s = s
      .replace(/\\left|\\right|\\;|\\,|\\quad|\\!/g, ' ')
      .replace(/\\delta/g, 'δ').replace(/\\Delta/g, 'Δ').replace(/\\mu/g, 'μ').replace(/\\pi/g, 'π')
      .replace(/\\sigma/g, 'σ').replace(/\\theta/g, 'θ').replace(/\\psi/g, 'ψ').replace(/\\lambda/g, 'λ')
      .replace(/\^\\circ/g, '°').replace(/\\circ/g, '°').replace(/\\longrightarrow|\\to/g, '<span class="chem-arrow">⟶</span>').replace(/\\rightleftharpoons/g, '<span class="chem-arrow">⇌</span>').replace(/\\longleftrightarrow|\\leftrightarrow/g, '<span class="chem-arrow">↔</span>').replace(/\\Rightarrow/g, '<span class="chem-arrow">⇒</span>').replace(/\\cdots/g, '···').replace(/\\cdot/g, '·').replace(/\\times/g, '×').replace(/\\ddagger/g, '‡')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\^([0-9a-zA-Z'\-\+])/g, '<sup>$1</sup>')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>').replace(/_([0-9a-zA-Z])/g, '<sub>$1</sub>')
      .replace(/[{}]/g, '');
    return `<span class="math-expr">${s}</span>`;
  }

  const SUB_MAP = { '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₐ':'a','ₑ':'e','ᵢ':'i','ₙ':'n','ₓ':'x' };
  const SUP_MAP = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-','ⁿ':'n','ⁱ':'i' };

  function normalizeUnicodeScriptsToTeX(str) {
    return str
      .replace(/[₀₁₂₃₄₅₆₇₈₉ₐₑᵢₙₓ]+/g, (m) => '_{' + m.split('').map((c) => SUB_MAP[c] || c).join('') + '}')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱ]+/g, (m) => '^{' + m.split('').map((c) => SUP_MAP[c] || c).join('') + '}')
      .replace(/‡/g, '^{\\ddagger}')
      .replace(/°/g, '^{\\circ}');
  }

  function chemStrToTeX(raw) {
    let s = normalizeUnicodeScriptsToTeX(String(raw || '').trim());
    // Convert common flat fractions into true LaTeX \frac{num}{den}
    s = s
      .replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, '\\frac{$1}{$2}')
      .replace(/\(([^()]+)\)\s*\/\s*([A-Za-z0-9_^{}\\.]+)/g, '\\frac{$1}{$2}')
      .replace(/(√[0-9]+\s*[A-Za-z]|[A-Za-z0-9_]+)\s*\/\s*([A-Za-z0-9_]+)/g, (full, a, b) => {
        if (/^(w|v|s|l|g|aq|or|and)$/i.test(a) || /^(w|v|s|l|g|aq|or|and)$/i.test(b)) return full;
        return `\\frac{${a}}{${b}}`;
      });
    // Convert symbols to LaTeX commands
    s = s
      .replace(/···/g, '\\cdots ')
      .replace(/⇌/g, ' \\rightleftharpoons ')
      .replace(/→/g, ' \\longrightarrow ')
      .replace(/↔/g, ' \\longleftrightarrow ')
      .replace(/⇒/g, ' \\Rightarrow ')
      .replace(/·/g, ' \\cdot ')
      .replace(/×/g, ' \\times ')
      .replace(/−|–/g, '-')
      .replace(/√([0-9]+|[a-zA-Z])/g, '\\sqrt{$1}')
      .replace(/Δ/g, '\\Delta ')
      .replace(/π/g, '\\pi ')
      .replace(/χ/g, '\\chi ')
      .replace(/λ/g, '\\lambda ')
      .replace(/ν/g, '\\nu ')
      .replace(/θ/g, '\\theta ')
      .replace(/α/g, '\\alpha ')
      .replace(/β/g, '\\beta ')
      .replace(/γ/g, '\\gamma ')
      .replace(/σ/g, '\\sigma ')
      .replace(/μ/g, '\\mu ')
      .replace(/ψ/g, '\\psi ')
      .replace(/δ/g, '\\delta ')
      .replace(/∞/g, '\\infty ')
      .replace(/≈/g, '\\approx ')
      .replace(/≤/g, '\\le ')
      .replace(/≥/g, '\\ge ')
      .replace(/≠/g, '\\ne ')
      .replace(/\|\|/g, '\\;\\|\\;')
      .replace(/_([a-zA-Z]{2,})/g, '_{\\text{$1}}')
      .replace(/\b(log|ln|sin|cos|tan|exp)\b/g, '\\$1');
    // Keep chemical element tokens & state tags upright (IUPAC LaTeX standard)
    s = s.replace(/\((s|l|g|aq)\)/g, '(\\mathrm{$1})');
    s = s.replace(/(?<![\\a-zA-Z])(Cl|Br|Na|Mg|Al|Ca|Fe|Cu|Zn|Ag|Au|Pb|Pt|Cs|Li|Si|Mn|Cr|Ni|Co|Sn|Hg|Ba|Sr|Be|Ti|He|Ne|Ar|Kr|Xe|CH|OH|HO|NH|NO|SO|CO|PO|CN|Nu|LG|Ph|Me|Et|KCl|NaCl|CaCl|ZnS|CaF|NaO|HCl|HNO|HSO|NaOH|KOH|DMSO|DMF|C|H|O|N|S|P|F|I|B|K)(?![a-z])/g, '\\mathrm{$1}');
    return s;
  }

  function renderTeX(tex, displayMode = false) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, { displayMode, throwOnError: false, strict: false });
      } catch (_) {}
    }
    return texToStackedHTML(tex);
  }

  // Dedicated Chemical Equation & Formula Renderer (always renders in crisp LaTeX!)
  function renderChemEquation(raw, displayMode = false) {
    if (!raw) return '';
    if (raw.includes('$')) return renderMathString(raw, displayMode);
    // If string is pure chemical/math expression (no long English sentence), render fully via LaTeX!
    const wordCount = (raw.match(/\b[a-z]{4,}\b/g) || []).length;
    if (wordCount <= 3) {
      return renderTeX(chemStrToTeX(raw), displayMode);
    }
    return renderMathString(raw, displayMode);
  }

  // Upgrade Unicode subscripts/superscripts & reaction arrows inside prose to crisp STIX LaTeX spans
  function formatInlineChemProse(text) {
    return text
      .replace(/([A-Za-z0-9\)\]])([₀₁₂₃₄₅₆₇₈₉ₐₑᵢₙₓ]+)/g, (_, b, sub) =>
        `${b}<sub>${sub.split('').map((c) => SUB_MAP[c] || c).join('')}</sub>`)
      .replace(/([A-Za-z0-9\)\]>])([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱ]+)/g, (_, b, sup) =>
        `${b}<sup>${sup.split('').map((c) => SUP_MAP[c] || c).join('')}</sup>`)
      .replace(/‡/g, '<sup>‡</sup>')
      .replace(/(→|⇌|↔|⇒)/g, '<span class="chem-arrow">$1</span>');
  }

  function renderMathString(raw, displayMode = false) {
    if (!raw) return '';
    // First render explicit $...$ or $$...$$ LaTeX blocks
    const parts = raw.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
    return parts.map((part) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        return renderTeX(part.slice(2, -2).trim(), true);
      }
      if (part.startsWith('$') && part.endsWith('$')) {
        return renderTeX(part.slice(1, -1).trim(), displayMode);
      }
      // Auto-upgrade embedded flat formula equations inside prose/cards (e.g. d = (Z × M) / (a³ × NA))
      let out = part.replace(/\(([^()]{2,26})\)\s*\/\s*\(([^()]{2,26})\)/g, (_m, n, d) =>
        `<span class="mfrac"><span class="mnum">${formatInlineChemProse(n)}</span><span class="mden">${formatInlineChemProse(d)}</span></span>`
      );
      out = out.replace(/(√[0-9]+\s*[a-zA-Z])\s*\/\s*([0-9]+|[a-zA-Z])/g, (_m, n, d) =>
        `<span class="mfrac"><span class="mnum">${n}</span><span class="mden">${d}</span></span>`
      );
      return formatInlineChemProse(out);
    }).join('');
  }

  const engine = new window.Chem3DEngine(els.threeContainer, els.labelsLayer);
  // Always render dark-stage high-contrast bonds & clouds inside the dark studio viewport!
  engine.darkMode = true;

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
    els.resultCount.textContent = `${state.filtered.length} of ${DATA.length} models`;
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
      const gKey = `Class ${item.cls} · ${item.chapter}`;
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
          <span class="item-title">${item.title}</span>
          <span class="item-badges">${mechBadge}<span class="tag-pill tag-${item.branch}">${item.branch}</span></span>
        `;
        btn.addEventListener('click', () => { selectConcept(item.id, true, true); closeMobileSidebar(); });
        frag.appendChild(btn);
      });
    });
    els.conceptList.appendChild(frag);
  }

  const ANODES = [
    { name: 'Zn | Zn²⁺ (−0.76 V)', E: -0.76, col: 0x94a3b8, lbl: 'Zn Anode' },
    { name: 'Mg | Mg²⁺ (−2.36 V)', E: -2.36, col: 0xd1d5db, lbl: 'Mg Anode' },
    { name: 'Fe | Fe²⁺ (−0.44 V)', E: -0.44, col: 0x78716c, lbl: 'Fe Anode' },
    { name: 'Ni | Ni²⁺ (−0.25 V)', E: -0.25, col: 0xa8a29e, lbl: 'Ni Anode' },
    { name: 'H₂ | H⁺ SHE (0.00 V)', E: 0.00, col: 0xe2e8f0, lbl: 'Pt (SHE)' }
  ];
  const CATHODES = [
    { name: 'Cu²⁺ | Cu (+0.34 V)', E: 0.34, col: 0xc88033, lbl: 'Cu Cathode' },
    { name: 'Ag⁺ | Ag (+0.80 V)', E: 0.80, col: 0xe5e7eb, lbl: 'Ag Cathode' },
    { name: 'Au³⁺ | Au (+1.50 V)', E: 1.50, col: 0xfacc15, lbl: 'Au Cathode' },
    { name: 'Fe³⁺ | Fe²⁺ (+0.77 V)', E: 0.77, col: 0x9ca3af, lbl: 'Pt (Fe³⁺)' },
    { name: 'H⁺ | H₂ SHE (0.00 V)', E: 0.00, col: 0xe2e8f0, lbl: 'Pt (SHE)' }
  ];
  const SOLUTES = [
    { name: 'Urea / Glucose (i = 1)', i: 1.0 },
    { name: 'NaCl (i = 2)', i: 2.0 },
    { name: 'CaCl₂ (i = 3)', i: 3.0 },
    { name: 'Al₂(SO₄)₃ (i = 5)', i: 5.0 },
    { name: 'CH₃COOH in Benzene (i = 0.5)', i: 0.5 }
  ];
  const GASES = [
    { name: 'H₂ (M = 2 g/mol)', short: 'H₂', M: 2, col: 0x38bdf8, size: 0.72 },
    { name: 'He (M = 4 g/mol)', short: 'He', M: 4, col: 0xfde047, size: 0.80 },
    { name: 'N₂ (M = 28 g/mol)', short: 'N₂', M: 28, col: 0x3b82f6, size: 1.00 },
    { name: 'O₂ (M = 32 g/mol)', short: 'O₂', M: 32, col: 0xef4444, size: 1.05 },
    { name: 'CO₂ (M = 44 g/mol)', short: 'CO₂', M: 44, col: 0x94a3b8, size: 1.24 }
  ];

  function renderCalcRows(rows) {
    els.simReadout.innerHTML = rows.map(([expr, res]) =>
      `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 0;border-bottom:1px dashed var(--border);">
        <span>${renderMathString(expr)}</span>
        <strong style="color:var(--primary);white-space:nowrap;">${res}</strong>
      </div>`
    ).join('');
  }

  function buildInteractiveChemLab(item) {
    const s = item.scene || {};
    const simType = s.simType || '';
    const latType = s.latticeType || '';
    els.dynamicControls.innerHTML = '';
    const panelEl = document.getElementById('panel-scroll');
    if (panelEl) panelEl.scrollTop = 0;

    // 1. Electrochemistry Material & Nernst Lab (Live Electrode Colors, Flow Speed/Direction, Solution Ion Density)
    if (['daniell_cell','she_cell','electrolytic_cell','fuel_cell','lead_battery'].includes(simType)) {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Electrochemistry & Nernst Lab';
      const st = { an: 0, cat: 0, cAn: 1.0, cCat: 1.0 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><label class="slider-label">Anode Material</label><select id="ec-an">${ANODES.map((x,i)=>`<option value="${i}">${x.name}</option>`).join('')}</select></div>
        <div class="slider-item"><label class="slider-label">Cathode Material</label><select id="ec-cat">${CATHODES.map((x,i)=>`<option value="${i}">${x.name}</option>`).join('')}</select></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">[Anode Ion]</label><span id="ec-can-v" class="slider-val">1.00 M</span></div><input id="ec-can" type="range" min="0.05" max="2.0" step="0.05" value="1.0" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">[Cathode Ion]</label><span id="ec-ccat-v" class="slider-val">1.00 M</span></div><input id="ec-ccat" type="range" min="0.05" max="2.0" step="0.05" value="1.0" /></div>
      `;
      const update = () => {
        const an = ANODES[st.an], cat = CATHODES[st.cat];
        const E0 = cat.E - an.E;
        const Q = st.cAn / Math.max(0.01, st.cCat);
        const Ecell = E0 - (0.0591 / 2) * Math.log10(Q);
        const dG = -2 * 96.485 * E0;
        engine.setSimParams({ anCol: an.col, catCol: cat.col, anLabel: an.lbl, catLabel: cat.lbl, Ecell, E0, cAn: st.cAn, cCat: st.cCat });
        renderCalcRows([
          [`$E^\\circ_{\\text{cell}} = ${cat.E} - (${an.E})$`, `${E0.toFixed(2)} V`],
          [`$E = E^\\circ - \\frac{0.0591}{2}\\log\\frac{${st.cAn.toFixed(2)}}{${st.cCat.toFixed(2)}}$`, `${Ecell.toFixed(3)} V`],
          [`$\\Delta G^\\circ = -nFE^\\circ$`, `${dG.toFixed(1)} kJ/mol`]
        ]);
      };
      document.getElementById('ec-an').addEventListener('change', (e) => { st.an = +e.target.value; update(); });
      document.getElementById('ec-cat').addEventListener('change', (e) => { st.cat = +e.target.value; update(); });
      document.getElementById('ec-can').addEventListener('input', (e) => { st.cAn = +e.target.value; document.getElementById('ec-can-v').textContent = `${st.cAn.toFixed(2)} M`; update(); });
      document.getElementById('ec-ccat').addEventListener('input', (e) => { st.cCat = +e.target.value; document.getElementById('ec-ccat-v').textContent = `${st.cCat.toFixed(2)} M`; update(); });
      update();
      return;
    }

    // 2A. Osmosis & Reverse Osmosis Lab (Live Piston, SPM Flow Direction, Liquid Levels)
    if (simType === 'osmosis') {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Osmosis & Reverse Osmosis Lab';
      const st = { sol: 1, m: 0.5, T: 298, pExt: 0 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><label class="slider-label">Solute Electrolyte</label><select id="sol-pick">${SOLUTES.map((x,i)=>`<option value="${i}" ${i===1?'selected':''}>${x.name}</option>`).join('')}</select></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Molarity (C)</label><span id="sol-m-v" class="slider-val">0.50 M</span></div><input id="sol-m" type="range" min="0.1" max="2.5" step="0.1" value="0.5" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">External Piston Pressure (P_ext)</label><span id="sol-p-v" class="slider-val">0 atm</span></div><input id="sol-p" type="range" min="0" max="60" step="1" value="0" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Temperature (T)</label><span id="sol-t-v" class="slider-val">298 K</span></div><input id="sol-t" type="range" min="273" max="353" step="5" value="298" /></div>
      `;
      const update = () => {
        const iVal = SOLUTES[st.sol].i;
        const pi = iVal * st.m * 0.0821 * st.T;
        const net = pi - st.pExt;
        engine.setSimParams({ solI: iVal, solM: st.m, temp: st.T, pExt: st.pExt });
        const regime = Math.abs(net) < 1.2
          ? `<span class="regime-pill warn">Equilibrium (P_ext ≈ π)</span>`
          : (net > 0 ? `<span class="regime-pill normal">Normal Osmosis →</span>` : `<span class="regime-pill reverse">← Reverse Osmosis (Desalination)</span>`);
        renderCalcRows([
          [`$\\pi = i C R T$`, `${pi.toFixed(1)} atm`],
          [`$P_{\\text{ext}} - \\pi$`, `${(st.pExt - pi).toFixed(1)} atm`]
        ]);
        els.simReadout.insertAdjacentHTML('afterbegin', regime);
      };
      document.getElementById('sol-pick').addEventListener('change', (e) => { st.sol = +e.target.value; update(); });
      document.getElementById('sol-m').addEventListener('input', (e) => { st.m = +e.target.value; document.getElementById('sol-m-v').textContent = `${st.m.toFixed(2)} M`; update(); });
      document.getElementById('sol-p').addEventListener('input', (e) => { st.pExt = +e.target.value; document.getElementById('sol-p-v').textContent = `${st.pExt} atm`; update(); });
      document.getElementById('sol-t').addEventListener('input', (e) => { st.T = +e.target.value; document.getElementById('sol-t-v').textContent = `${st.T} K`; update(); });
      update();
      return;
    }

    // 2B. Boiling Point Elevation Lab (Live Hotplate, Solute Surface Blocking, Thermometer & Boiling State)
    if (simType === 'bp_elevation') {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Boiling Point Elevation Lab';
      const st = { sol: 1, m: 0.8, T: 374 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><label class="slider-label">Non-Volatile Solute</label><select id="sol-pick">${SOLUTES.map((x,i)=>`<option value="${i}" ${i===1?'selected':''}>${x.name}</option>`).join('')}</select></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Molality (m)</label><span id="sol-m-v" class="slider-val">0.80 m</span></div><input id="sol-m" type="range" min="0.0" max="3.0" step="0.1" value="0.8" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Beaker Temp (T)</label><span id="sol-t-v" class="slider-val">374 K</span></div><input id="sol-t" type="range" min="350" max="388" step="0.5" value="374" /></div>
      `;
      const update = () => {
        const iVal = SOLUTES[st.sol].i;
        const dTb = iVal * 0.52 * st.m;
        const Tb = 373.15 + dTb;
        const boiling = st.T >= Tb;
        engine.setSimParams({ solI: iVal, solM: st.m, temp: st.T });
        renderCalcRows([
          [`$\\Delta T_b = i K_b m$`, `+${dTb.toFixed(2)} K`],
          [`$T_b = 373.15 + \\Delta T_b$`, `${Tb.toFixed(2)} K`]
        ]);
        els.simReadout.insertAdjacentHTML('afterbegin', boiling
          ? `<span class="regime-pill warn">Boiling Vigorous (T ≥ Tb)</span>`
          : `<span class="regime-pill normal">Below Tb · Raise T or Cut m</span>`);
      };
      document.getElementById('sol-pick').addEventListener('change', (e) => { st.sol = +e.target.value; update(); });
      document.getElementById('sol-m').addEventListener('input', (e) => { st.m = +e.target.value; document.getElementById('sol-m-v').textContent = `${st.m.toFixed(2)} m`; update(); });
      document.getElementById('sol-t').addEventListener('input', (e) => { st.T = +e.target.value; document.getElementById('sol-t-v').textContent = `${st.T} K`; update(); });
      update();
      return;
    }

    // 2C. Freezing Point Depression Lab (Live Ice Crystal Lattice vs Solute Melting Disruption)
    if (simType === 'fp_depression') {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Freezing Point Depression Lab';
      const st = { sol: 1, m: 0.6, T: 271 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><label class="slider-label">Antifreeze / Salt Solute</label><select id="sol-pick">${SOLUTES.map((x,i)=>`<option value="${i}" ${i===1?'selected':''}>${x.name}</option>`).join('')}</select></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Molality (m)</label><span id="sol-m-v" class="slider-val">0.60 m</span></div><input id="sol-m" type="range" min="0.0" max="3.0" step="0.1" value="0.6" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Cryostat Temp (T)</label><span id="sol-t-v" class="slider-val">271 K</span></div><input id="sol-t" type="range" min="250" max="282" step="0.5" value="271" /></div>
      `;
      const update = () => {
        const iVal = SOLUTES[st.sol].i;
        const dTf = iVal * 1.86 * st.m;
        const Tf = 273.15 - dTf;
        const frozen = st.T <= Tf;
        engine.setSimParams({ solI: iVal, solM: st.m, temp: st.T });
        renderCalcRows([
          [`$\\Delta T_f = i K_f m$`, `−${dTf.toFixed(2)} K`],
          [`$T_f = 273.15 - \\Delta T_f$`, `${Tf.toFixed(2)} K`]
        ]);
        els.simReadout.insertAdjacentHTML('afterbegin', frozen
          ? `<span class="regime-pill normal">Frozen Ice Lattice (T ≤ Tf)</span>`
          : `<span class="regime-pill warn">Melted by Solute (T > Tf)</span>`);
      };
      document.getElementById('sol-pick').addEventListener('change', (e) => { st.sol = +e.target.value; update(); });
      document.getElementById('sol-m').addEventListener('input', (e) => { st.m = +e.target.value; document.getElementById('sol-m-v').textContent = `${st.m.toFixed(2)} m`; update(); });
      document.getElementById('sol-t').addEventListener('input', (e) => { st.T = +e.target.value; document.getElementById('sol-t-v').textContent = `${st.T} K`; update(); });
      update();
      return;
    }

    // 2D. Raoult's Law & Deviations Lab (Live 3D Surface Warping)
    if (simType === 'raoult_surface') {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Raoult’s Law & Azeotrope Lab';
      const st = { dev: 'both', T: 298 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><label class="slider-label">Solution Behavior</label>
          <select id="rl-dev">
            <option value="both" selected>Compare All (+ve / Ideal / −ve)</option>
            <option value="ideal">Ideal Solution (ΔHmix = 0)</option>
            <option value="pos">Positive Deviation (Ethanol + Acetone)</option>
            <option value="neg">Negative Deviation (CHCl₃ + Acetone)</option>
          </select>
        </div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Temperature (T)</label><span id="rl-t-v" class="slider-val">298 K</span></div><input id="rl-t" type="range" min="273" max="363" step="5" value="298" /></div>
      `;
      const update = () => {
        engine.setSimParams({ raoultDev: st.dev, temp: st.T });
        const pScale = (0.75 + (st.T - 273) / 100 * 0.65).toFixed(2);
        const note = st.dev === 'pos' ? 'Min-boiling azeotrope' : (st.dev === 'neg' ? 'Max-boiling azeotrope' : 'Linear ideal plane');
        renderCalcRows([
          [`$P_{\\text{total}} = P^\\circ_A\\chi_A + P^\\circ_B\\chi_B$`, `${pScale}× P°`],
          [`Regime`, note]
        ]);
      };
      document.getElementById('rl-dev').addEventListener('change', (e) => { st.dev = e.target.value; update(); });
      document.getElementById('rl-t').addEventListener('input', (e) => { st.T = +e.target.value; document.getElementById('rl-t-v').textContent = `${st.T} K`; update(); });
      update();
      return;
    }

    // 2E. Molarity & Dilution Particle Chamber
    if (simType === 'molarity_box') {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Molarity & Particle Count Lab';
      const st = { sol: 1, m: 0.8, T: 298 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><label class="slider-label">Solute Electrolyte</label><select id="sol-pick">${SOLUTES.map((x,i)=>`<option value="${i}" ${i===1?'selected':''}>${x.name}</option>`).join('')}</select></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Molarity (M)</label><span id="sol-m-v" class="slider-val">0.80 M</span></div><input id="sol-m" type="range" min="0.1" max="2.5" step="0.1" value="0.8" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Temperature (T)</label><span id="sol-t-v" class="slider-val">298 K</span></div><input id="sol-t" type="range" min="273" max="373" step="5" value="298" /></div>
      `;
      const update = () => {
        const iVal = SOLUTES[st.sol].i;
        engine.setSimParams({ solI: iVal, solM: st.m, temp: st.T });
        renderCalcRows([
          [`Effective Osmolarity $i\\cdot M$`, `${(iVal * st.m).toFixed(2)} Osm`],
          [`Particles / L`, `${(iVal * st.m * 6.022).toFixed(2)}×10²³`]
        ]);
      };
      document.getElementById('sol-pick').addEventListener('change', (e) => { st.sol = +e.target.value; update(); });
      document.getElementById('sol-m').addEventListener('input', (e) => { st.m = +e.target.value; document.getElementById('sol-m-v').textContent = `${st.m.toFixed(2)} M`; update(); });
      document.getElementById('sol-t').addEventListener('input', (e) => { st.T = +e.target.value; document.getElementById('sol-t-v').textContent = `${st.T} K`; update(); });
      update();
      return;
    }

    // 3. Solid State Crystal Lattice Density Calculator (Live 3D Unit Cell Scaling!)
    if (item.type === 'lattice' && ['sc','bcc','fcc','nacl','cscl','zns','caf2','na2o'].includes(latType)) {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = 'Crystal Unit Cell Calculator';
      const Zmap = { sc: 1, bcc: 2, fcc: 4, nacl: 4, cscl: 1, zns: 4, caf2: 4, na2o: 4 };
      const Z = Zmap[latType] || 4;
      const st = { a: 400, M: 58.5 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Edge Length (a)</label><span id="lat-a-v" class="slider-val">400 pm</span></div><input id="lat-a" type="range" min="280" max="620" step="10" value="400" /></div>
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Molar Mass (M)</label><span id="lat-m-v" class="slider-val">58.5 g/mol</span></div><input id="lat-m" type="range" min="20" max="210" step="2" value="58.5" /></div>
      `;
      const update = () => {
        engine.setSimParams({ latticeA: st.a, latticeM: st.M });
        const aCm = st.a * 1e-10;
        const dens = (Z * st.M) / (Math.pow(aCm, 3) * 6.022e23);
        const r = latType === 'sc' ? st.a / 2 : (latType === 'bcc' ? (Math.sqrt(3) * st.a) / 4 : (Math.sqrt(2) * st.a) / 4);
        renderCalcRows([
          [`$d = \\frac{Z\\cdot M}{a^3 N_A}\\;(Z=${Z})$`, `${dens.toFixed(2)} g/cm³`],
          [`Atom Radius $r$`, `${r.toFixed(1)} pm`]
        ]);
      };
      document.getElementById('lat-a').addEventListener('input', (e) => { st.a = +e.target.value; document.getElementById('lat-a-v').textContent = `${st.a} pm`; update(); });
      document.getElementById('lat-m').addEventListener('input', (e) => { st.M = +e.target.value; document.getElementById('lat-m-v').textContent = `${st.M} g/mol`; update(); });
      update();
      return;
    }

    // 4. Physical Chemistry Gas, Kinetics & Catalyst Lab (Live v_rms Speed, Species Color/Size, Barrier Height)
    if (['gas_box','equilibrium_box','le_chatelier','collision_theory','entropy_diffusion','maxwell_boltzmann','arrhenius_3d','vdw_surface','pes_catalyst','first_order_3d'].includes(simType)) {
      els.simBar.classList.remove('hidden');
      els.simBarTitle.textContent = simType === 'pes_catalyst' ? 'Kinetics & Catalyst Lab' : 'Gas & Kinetics Lab';
      const st = { T: 300, gas: 2, cat: 35 };
      els.dynamicControls.innerHTML = `
        <div class="slider-item"><div class="slider-top"><label class="slider-label">Temperature (T)</label><span id="pc-t-v" class="slider-val">300 K</span></div><input id="pc-t" type="range" min="150" max="900" step="25" value="300" /></div>
        ${simType === 'pes_catalyst'
          ? `<div class="slider-item"><div class="slider-top"><label class="slider-label">Catalyst Strength</label><span id="pc-c-v" class="slider-val">35%</span></div><input id="pc-c" type="range" min="0" max="100" step="5" value="35" /></div>`
          : `<div class="slider-item"><label class="slider-label">Gas Species</label><select id="pc-gas">${GASES.map((g,i)=>`<option value="${i}" ${i===2?'selected':''}>${g.name}</option>`).join('')}</select></div>`
        }
      `;
      const update = () => {
        const g = GASES[st.gas];
        engine.setSimParams({ temp: st.T, catalyst: st.cat, gasM: g.M, gasCol: g.col, gasSize: g.size, gasName: g.short });
        const M = g.M / 1000;
        const vrms = Math.sqrt((3 * 8.314 * st.T) / M);
        const ke = 1.5 * 8.314 * st.T / 1000;
        if (simType === 'pes_catalyst') {
          const ea = 80 * (1 - st.cat * 0.0055);
          renderCalcRows([
            [`$E_a\\;(\\text{catalyzed})$`, `${ea.toFixed(1)} kJ/mol`],
            [`$T$`, `${st.T} K`],
            [`Rate Boost $e^{\\Delta E_a/RT}$`, `${Math.exp(((80 - ea) * 1000) / (8.314 * st.T)).toExponential(1)}×`]
          ]);
        } else {
          renderCalcRows([
            [`$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$`, `${vrms.toFixed(0)} m/s`],
            [`$\\text{KE}_{\\text{avg}} = \\frac{3}{2}RT$`, `${ke.toFixed(2)} kJ/mol`]
          ]);
        }
      };
      document.getElementById('pc-t').addEventListener('input', (e) => { st.T = +e.target.value; document.getElementById('pc-t-v').textContent = `${st.T} K`; update(); });
      const cg = document.getElementById('pc-c'); if (cg) cg.addEventListener('input', (e) => { st.cat = +e.target.value; document.getElementById('pc-c-v').textContent = `${st.cat}%`; update(); });
      const gg = document.getElementById('pc-gas'); if (gg) gg.addEventListener('change', (e) => { st.gas = +e.target.value; update(); });
      update();
      return;
    }

    els.simBar.classList.add('hidden');
  }


  function setPanelTab(tabName) {
    document.querySelectorAll('#panel-tabs .ptab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    ['lab', 'info', 'exam'].forEach((t) => {
      const pane = document.getElementById('pane-' + t);
      if (pane) pane.classList.toggle('active', t === tabName);
    });
    const sc = document.getElementById('panel-scroll');
    if (sc) sc.scrollTop = 0;
  }

  document.querySelectorAll('#panel-tabs .ptab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setPanelTab(btn.dataset.tab));
  });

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

    els.conceptList.querySelectorAll('.concept-item').forEach((el) => el.classList.toggle('active', el.dataset.id === item.id));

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
    els.conceptTitle.innerHTML = renderMathString(item.title);
    els.conceptFormula.innerHTML = renderChemEquation(item.formula || '');
    els.btnBookmark.classList.toggle('active', state.bookmarks.has(item.id));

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

    buildInteractiveChemLab(item);

    if (item.type === 'mechanism' && item.scene && item.scene.stages) {
      els.mechBar.classList.remove('hidden');
      els.mechScrubber.max = String(item.scene.stages.length - 1);
      els.mechScrubber.value = '0';
      updateMechUI(0);
    } else {
      els.mechBar.classList.add('hidden');
    }

    const hasInteractive = !els.simBar.classList.contains('hidden') || !els.mechBar.classList.contains('hidden');
    const labDot = document.getElementById('tab-dot-lab');
    const labEmpty = document.getElementById('lab-empty-note');
    if (labDot) labDot.classList.toggle('hidden', !hasInteractive);
    if (labEmpty) labEmpty.classList.toggle('hidden', hasInteractive);
    setPanelTab(hasInteractive ? 'lab' : 'info');

    els.statsStrip.innerHTML = (item.stats || []).map(([k, v]) => `
      <div class="tele-card"><div class="tele-label">${k}</div><div class="tele-value">${renderChemEquation(v)}</div></div>
    `).join('');
    els.conceptSummary.innerHTML = renderMathString(item.summary || '');

    if (item.equation || item.reagents) {
      els.reactionBlock.classList.remove('hidden');
      els.rxnEq.innerHTML = renderMathString(item.equation || '');
      els.rxnMeta.innerHTML = item.reagents ? `<strong>Reagents:</strong> ${renderMathString(item.reagents)}` : '';
    } else {
      els.reactionBlock.classList.add('hidden');
    }

    if (item.steps && item.steps.length) {
      els.stepsList.classList.remove('hidden');
      els.stepsList.innerHTML = item.steps.map((s) => `<li>${renderMathString(s)}</li>`).join('');
    } else {
      els.stepsList.classList.add('hidden');
    }

    els.examNotes.innerHTML = (item.notes || []).map((n) => `<li>${renderMathString(n)}</li>`).join('');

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
    updateNavButtons();
  }

  function updateNavButtons() {
    const idx = state.filtered.findIndex((x) => x.id === state.activeId);
    els.prevBtn.disabled = idx <= 0;
    els.nextBtn.disabled = idx < 0 || idx >= state.filtered.length - 1;
    els.posIndicator.textContent = idx >= 0 ? `${idx + 1} / ${state.filtered.length}` : `${state.filtered.length} models`;
  }

  function closeMobileSidebar() { els.sidebar.classList.remove('open'); els.backdrop.classList.add('hidden'); }

  /* Interactive Periodic Table */
  const PTABLE = window.PERIODIC_ELEMENTS || [];
  function renderPeriodicTable() {
    els.ptableGrid.innerHTML = '';
    const mode = state.ptableMode;
    PTABLE.forEach((el) => {
      const [z, sym, name, mass, grp, per, blk, en, rad, ie] = el;
      const cell = document.createElement('button');
      cell.className = 'pt-cell' + (z === state.selectedElZ ? ' selected' : '');
      cell.style.gridColumn = String(grp); cell.style.gridRow = String(per);
      if (mode === 'block') cell.classList.add('blk-' + blk);
      else {
        const ratio = mode === 'en' ? (en > 0 ? en / 4.0 : 0) : (mode === 'radius' ? Math.min(1, rad / 300) : Math.min(1, ie / 2400));
        cell.style.background = ratio > 0 ? `hsla(${215 - ratio * 185}, 78%, 52%, 0.24)` : 'var(--bg-subtle)';
      }
      const subVal = mode === 'en' ? (en || '—') : (mode === 'radius' ? `${rad}` : (mode === 'ie' ? `${ie}` : name));
      cell.innerHTML = `<span class="pt-num">${z}</span><span class="pt-sym">${sym}</span><span class="pt-name">${subVal}</span>`;
      cell.addEventListener('click', () => { state.selectedElZ = z; renderPeriodicDetail(el); renderPeriodicTable(); });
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
        <div class="pt-meta-item"><span>Mass</span><strong>${mass} u</strong></div>
        <div class="pt-meta-item"><span>Block</span><strong>${blk}-block</strong></div>
        <div class="pt-meta-item"><span>EN</span><strong>${en || 'N/A'}</strong></div>
        <div class="pt-meta-item"><span>Radius</span><strong>${rad} pm</strong></div>
        <div class="pt-meta-item"><span>1st IE</span><strong>${ie} kJ/mol</strong></div>
      </div>
      <button id="pt-search-el" class="nav-jump-btn">Search "${name}" Models &rarr;</button>
    `;
    const btn = document.getElementById('pt-search-el');
    if (btn) {
      btn.addEventListener('click', () => {
        els.ptableModal.classList.add('hidden');
        els.searchInput.value = sym; state.query = sym; els.searchClear.classList.remove('hidden');
        applyFilters(); if (state.filtered.length) selectConcept(state.filtered[0].id, true, true);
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

  // Ko-fi & UPI Modals
  const closeKofiModal = () => { els.kofiModal.classList.add('hidden'); els.popupUpiQrBox.classList.add('hidden'); };
  els.kofiClose.addEventListener('click', closeKofiModal);
  els.kofiLater.addEventListener('click', closeKofiModal);
  els.kofiModal.addEventListener('click', (e) => { if (e.target === els.kofiModal) closeKofiModal(); });
  els.popupGpayToggle.addEventListener('click', () => els.popupUpiQrBox.classList.toggle('hidden'));
  els.footerGpayBtn.addEventListener('click', () => els.upiModal.classList.remove('hidden'));
  els.upiClose.addEventListener('click', () => els.upiModal.classList.add('hidden'));
  els.upiModal.addEventListener('click', (e) => { if (e.target === els.upiModal) els.upiModal.classList.add('hidden'); });

  document.querySelectorAll('[data-copy-upi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy-upi') || 'sivasachin022@oksbi';
      const done = () => { const orig = btn.textContent; btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = orig; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(done).catch(() => {
          const ta = document.createElement('textarea'); ta.value = val; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (_) {} document.body.removeChild(ta); done();
        });
      } else {
        const ta = document.createElement('textarea'); ta.value = val; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (_) {} document.body.removeChild(ta); done();
      }
    });
  });

  // UI Events
  
  const sbCloseBtn = document.getElementById('sidebar-close-btn');
  if (sbCloseBtn) {
    sbCloseBtn.addEventListener('click', () => {
      if (window.innerWidth > 1060) {
        document.body.classList.add('sidebar-collapsed');
        try { localStorage.setItem('chem3d_sidebar_collapsed', '1'); } catch (_) {}
      } else {
        closeMobileSidebar();
      }
    });
  }

  els.menuToggle.addEventListener('click', () => {
    if (window.innerWidth > 1060) {
      document.body.classList.remove('sidebar-collapsed');
      try { localStorage.setItem('chem3d_sidebar_collapsed', document.body.classList.contains('sidebar-collapsed') ? '1' : '0'); } catch (_) {}
    } else {
      const open = els.sidebar.classList.toggle('open');
      els.backdrop.classList.toggle('hidden', !open);
    }
  });
  try { if (window.innerWidth > 1060 && localStorage.getItem('chem3d_sidebar_collapsed') === '1') document.body.classList.add('sidebar-collapsed'); } catch (_) {}
  els.backdrop.addEventListener('click', closeMobileSidebar);
  els.searchInput.addEventListener('input', () => { state.query = els.searchInput.value; els.searchClear.classList.toggle('hidden', !state.query); applyFilters(); });
  els.searchClear.addEventListener('click', () => { els.searchInput.value = ''; state.query = ''; els.searchClear.classList.add('hidden'); applyFilters(); els.searchInput.focus(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== els.searchInput) { e.preventDefault(); els.searchInput.focus(); }
    else if (e.key === 'Escape') {
      els.ptableModal.classList.add('hidden'); closeKofiModal(); els.upiModal.classList.add('hidden');
      if (document.activeElement === els.searchInput) els.searchInput.blur();
    }
  });

  document.querySelectorAll('[data-branch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.branch = btn.dataset.branch;
      document.querySelectorAll('[data-branch]').forEach((el) => el.classList.toggle('active', el.dataset.branch === state.branch));
      populateChapters(); applyFilters();
    });
  });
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
    state.cls = 'ALL'; state.branch = 'ALL'; state.type = 'ALL'; state.chapter = 'ALL'; state.query = ''; state.onlyBookmarks = false;
    els.searchInput.value = ''; els.searchClear.classList.add('hidden'); els.typeFilter.value = 'ALL'; els.bookmarkFilterBtn.classList.remove('active');
    document.querySelectorAll('[data-class]').forEach((el) => el.classList.toggle('active', el.dataset.class === 'ALL'));
    document.querySelectorAll('[data-branch]').forEach((el) => el.classList.toggle('active', el.dataset.branch === 'ALL'));
    populateChapters(); applyFilters();
  });

  els.btnBookmark.addEventListener('click', () => {
    if (!state.activeId) return;
    if (state.bookmarks.has(state.activeId)) state.bookmarks.delete(state.activeId); else state.bookmarks.add(state.activeId);
    els.btnBookmark.classList.toggle('active', state.bookmarks.has(state.activeId));
    saveBookmarks(); if (state.onlyBookmarks) applyFilters();
  });
  els.bookmarkFilterBtn.addEventListener('click', () => { state.onlyBookmarks = !state.onlyBookmarks; els.bookmarkFilterBtn.classList.toggle('active', state.onlyBookmarks); applyFilters(); });

  els.themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) { document.documentElement.removeAttribute('data-theme'); try { localStorage.setItem('chem3d_theme', 'light'); } catch (_) {} }
    else { document.documentElement.setAttribute('data-theme', 'dark'); try { localStorage.setItem('chem3d_theme', 'dark'); } catch (_) {} }
  });

  // Stage Dock Controls
  els.btnCloud.addEventListener('click', () => {
    engine.cloudMode = !engine.cloudMode;
    els.btnCloud.classList.toggle('active', engine.cloudMode);
    if (engine.currentSpec) {
      els.cloudLegend.classList.toggle('hidden', !(engine.cloudMode && engine.currentSpec.type !== 'orbital'));
      engine.loadConcept(engine.currentSpec, true);
    }
  });
  els.btnAutorotate.addEventListener('click', () => { engine.autoRotate = !engine.autoRotate; els.btnAutorotate.classList.toggle('active', engine.autoRotate); });
  els.btnLabels.addEventListener('click', () => { engine.showLabels = !engine.showLabels; els.btnLabels.classList.toggle('active', engine.showLabels); });
  const styles = ['ball-stick', 'spacefill', 'wireframe'];
  const styleLabels = { 'ball-stick': 'Ball-Stick', spacefill: 'Spacefill', wireframe: 'Wireframe' };
  els.btnStyle.addEventListener('click', () => {
    const next = styles[(styles.indexOf(engine.styleMode) + 1) % styles.length];
    engine.styleMode = next; els.btnStyle.textContent = styleLabels[next];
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
  els.mechPlay.addEventListener('click', () => { engine.mechState.playing = !engine.mechState.playing; els.mechPlay.textContent = engine.mechState.playing ? 'Pause' : 'Play'; });
  els.mechPrev.addEventListener('click', () => { engine.mechState.playing = false; const p = Math.max(0, Math.round(engine.mechState.progress) - 1); engine.setMechanismProgress(p); updateMechUI(p); });
  els.mechNext.addEventListener('click', () => { engine.mechState.playing = false; const m = engine.mechState.stages ? engine.mechState.stages.length - 1 : 0; const n = Math.min(m, Math.round(engine.mechState.progress) + 1); engine.setMechanismProgress(n); updateMechUI(n); });
  const speeds = [0.5, 1.0, 2.0];
  els.mechSpeed.addEventListener('click', () => { const next = speeds[(speeds.indexOf(engine.simParams.speed) + 1) % speeds.length]; engine.simParams.speed = next; els.mechSpeed.textContent = `${next}×`; });
  els.mechScrubber.addEventListener('input', () => { engine.mechState.playing = false; const val = parseFloat(els.mechScrubber.value); engine.setMechanismProgress(val); updateMechUI(val); });

  els.prevBtn.addEventListener('click', () => { const idx = state.filtered.findIndex((x) => x.id === state.activeId); if (idx > 0) selectConcept(state.filtered[idx - 1].id, true, true); });
  els.nextBtn.addEventListener('click', () => { const idx = state.filtered.findIndex((x) => x.id === state.activeId); if (idx >= 0 && idx < state.filtered.length - 1) selectConcept(state.filtered[idx + 1].id, true, true); });

  saveBookmarks();
  populateChapters();
  applyFilters();
  const initialHash = (window.location.hash || '').replace(/^#/, '');
  const startItem = DATA.find((x) => x.id === initialHash) || DATA.find((x) => x.id === 'sn2-mechanism') || DATA[0];
  if (startItem) selectConcept(startItem.id, false, false);
})();
