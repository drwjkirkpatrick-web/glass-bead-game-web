/* ══════════════════════════════════════════════════════════════════════════
   The Glass Bead Game — Castalia
   Board · Move Desk · Six-Stage Pipeline · Codex · Thread · Seal
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const E = window.GBGEngine;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const STORE_KEY = 'gbg.castalia.v2';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const DOMS = {};
  E.domains.forEach((d) => { DOMS[d.id] = d; });
  const DOMAIN_IDS = E.domainIds;

  // The Castalian wheel — nine stations on an ellipse
  const CX = 500, CY = 360, RX = 356, RY = 262;
  const ANCHORS = {};
  DOMAIN_IDS.forEach((id, i) => {
    const deg = -90 + i * 40;
    const a = deg * Math.PI / 180;
    ANCHORS[id] = { x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY, deg: deg, id: id };
  });

  const RING1 = 58, RING2 = 100, RING_CAP = 6;

  // ── LCARS 2027 palettes — the 16 sets in css/lcars-2027.css ──────────────
  const PALETTES = [
    ['luminous-blue', 'Luminous Blue'], ['bio-teal', 'Bio Teal'], ['champagne-warm', 'Champagne Warm'],
    ['dusk-indigo', 'Dusk Indigo'], ['energy-orange', 'Energy Orange'], ['digital-earth', 'Digital Earth'],
    ['heat-map', 'Heat Map'], ['riso-fluorescent', 'Riso Fluorescent'], ['deep-teal', 'Deep Teal'],
    ['matcha-clay', 'Matcha Clay'], ['butter-cherry', 'Butter Cherry'], ['olive-botanical', 'Olive Botanical'],
    ['clay-terracotta', 'Clay Terracotta'], ['mineral-greige', 'Mineral Greige'], ['pop-pink', 'Pop Pink'],
    ['eclipse-neon', 'Eclipse Neon']
  ];
  const PALETTE_KEY = 'gbg.palette';
  // each discipline takes one LCARS semantic color from the active palette
  const ROLE_BY_DOMAIN = {
    musica: 'frame', mathematica: 'primary', historia: 'secondary', natura: 'nav',
    lingua: 'data', philosophia: 'data-2', technologia: 'frame-2', medicina: 'nav-2', coda: 'data-3'
  };
  let paletteId = 'luminous-blue';
  let palCache = {};

  function cssVar(name) {
    if (palCache[name] === undefined) {
      palCache[name] = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }
    return palCache[name];
  }
  function domColor(id) { return cssVar('--lcars-' + (ROLE_BY_DOMAIN[id] || 'data')); }
  function paletteInit() {
    let saved = null;
    try { saved = localStorage.getItem(PALETTE_KEY); } catch (e) { /* private mode */ }
    if (!saved || !PALETTES.some((p) => p[0] === saved)) saved = 'luminous-blue';
    paletteId = saved;
    document.documentElement.setAttribute('data-lcars-palette', paletteId);
    palCache = {};
  }
  function paintThemeLabel() {
    const idx = Math.max(0, PALETTES.findIndex((p) => p[0] === paletteId));
    const nameEl = $('#theme-name');
    if (nameEl) nameEl.textContent = PALETTES[idx][1];
    const btn = $('#btn-theme');
    if (btn) btn.title = '2027 palette ' + (idx + 1) + ' / ' + PALETTES.length + ' — ' + PALETTES[idx][1] + ' · click or press T to cycle';
  }
  function applyPalette(id, rerender) {
    paletteId = id;
    document.documentElement.setAttribute('data-lcars-palette', id);
    try { localStorage.setItem(PALETTE_KEY, id); } catch (e) { /* ignore */ }
    palCache = {};
    paintThemeLabel();
    if (rerender && state) refresh();
  }
  function cyclePalette() {
    const i = Math.max(0, PALETTES.findIndex((p) => p[0] === paletteId));
    applyPalette(PALETTES[(i + 1) % PALETTES.length][0], true);
  }

  // Curated opening motifs per discipline (labels exist in the catalog)
  const SEED_LABELS = {
    musica: ['Circle of fifths', "Bach's Canon per tonos", 'Overtone series', 'Voice-leading space', 'Twelve-tone serialism', 'Counterpoint'],
    mathematica: ['Möbius strip', 'Recursive function f(n)', 'Fractal geometry', 'Eigenvalue λ of operator L', 'Kolmogorov complexity K(s)', 'Halting problem'],
    historia: ["Vico's corsi e ricorsi", 'Dialectical historical process', "Spengler's morphology of cultures", "Foucault's genealogy", "Kuhn's paradigm shift", 'The printing revolution'],
    natura: ['Spider web geometry', 'DNA double helix', 'Crystal lattice symmetry', 'Birdsong', 'Firefly synchrony', 'Honeybee waggle dance'],
    lingua: ['Syntax tree', 'Poetic meter', 'Semiotics', 'Phonology', 'Deixis', 'Garden-path sentence'],
    philosophia: ['Epistemological limits', 'Hegelian dialectical synthesis', 'Hermeneutic circle', 'Metaphysical infinity', "Ockham's razor", "Searle's Chinese room"],
    technologia: ['Digital circuits', 'Cryptography', 'Compilers', 'Machine learning', 'Public-key cryptography', 'Rate limiting'],
    medicina: ['Immune system', 'Circadian rhythm', 'Homeostasis', 'Apoptosis', 'Antibiotic resistance', 'Herd immunity'],
    coda: ['Algorithm', 'Recursion in code', 'Functional programming', 'Regex/pattern matching engines', 'Garbage collection', 'Circuit breaker']
  };

  // Concept index: every catalog side → {label, text, domain}
  const CONCEPT_INDEX = {};
  for (const p of E.pairs) {
    for (const iso of p.isos) {
      const ka = p.a + '|' + iso.aShort;
      if (!(ka in CONCEPT_INDEX)) CONCEPT_INDEX[ka] = { label: iso.aShort, text: iso.a, domain: p.a };
      const kb = p.b + '|' + iso.bShort;
      if (!(kb in CONCEPT_INDEX)) CONCEPT_INDEX[kb] = { label: iso.bShort, text: iso.b, domain: p.b };
    }
  }

  const PROPERTY_SUGGESTIONS = [
    'recursive self-reference returning transformed',
    'a structure that mirrors itself at every scale',
    'an order beneath apparent multiplicity',
    'a boundary that can be crossed but not held',
    'growth that feeds back on itself',
    'a whole encoded in each of its parts',
    'symmetry hiding inside transformation',
    'the same form spoken in another tongue',
    'a cycle that returns altered',
    'a limit reached only by approaching it',
    'discrete steps that approximate a curve',
    'a network whose paths are its structure',
    'two voices that become one line',
    'an invariant that survives every change',
    'the map and the territory as one shape',
    'a law that includes its own exception'
  ];

  // ────────────────────────────── state ──────────────────────────────
  let state = null;
  let ui = freshUi();

  function freshUi() {
    return {
      phase: 'idle',
      destDomain: null,
      property: '',
      result: null,
      chosenIsoId: null,
      resonance: '',
      selNode: null,
      selEdge: null,
      pipeline: null,
      chipSeed: 0,
      focusDomain: null,
      introMode: 'first',
      introMotifs: [],
      introSel: null,
      codexPair: 'math-music',
      codexQuery: '',
      scoreTimer: null,
      sealOpen: false
    };
  }

  function resetMoveUi() {
    ui.phase = 'idle';
    ui.destDomain = null;
    ui.property = '';
    ui.result = null;
    ui.chosenIsoId = null;
    ui.resonance = '';
    ui.pipeline = null;
    ui.selNode = null;
    ui.selEdge = null;
  }

  // ────────────────────────────── utilities ──────────────────────────────
  // Every dynamic string interpolated into innerHTML below passes through esc()
  // (or is a fixed internal id / enum), so user-entered concepts, properties and
  // resonance sentences are always HTML-escaped before insertion.
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }
  function hexA(hex, a) {
    const h = hex.replace('#', '');
    const n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function domainStyle(id) {
    const c = domColor(id);
    return '--dc:' + c + ';--dc-line:' + hexA(c, 0.55) + ';--dc-soft:' + hexA(c, 0.16);
  }
  function trunc(s, n) {
    s = String(s || '');
    return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
  }
  function svgEl(tag, attrs, text) {
    const el = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) {
      if (attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, attrs[k]);
    }
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function rng(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ────────────────────────────── persistence ──────────────────────────────
  function save() {
    if (!state) return;
    state.updatedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return false;
      const s = JSON.parse(raw);
      if (!s || s.v !== 2 || !Array.isArray(s.nodes) || !s.nodes.length || !Array.isArray(s.moves)) return false;
      if (!s.nodes.some((n) => n.id === s.currentOriginId)) s.currentOriginId = s.nodes[s.nodes.length - 1].id;
      state = s;
      return true;
    } catch (e) { return false; }
  }

  // ────────────────────────────── graph helpers ──────────────────────────────
  function nodeById(id) { return state.nodes.find((n) => n.id === id) || null; }
  function currentNode() { return state ? nodeById(state.currentOriginId) : null; }

  function slotPos(domain, k, n) {
    const A = ANCHORS[domain];
    let angleDeg, rad;
    if (n <= RING_CAP) {
      rad = RING1; angleDeg = -90 + k * (360 / n);
    } else if (k < RING_CAP) {
      rad = RING1; angleDeg = -90 + k * (360 / RING_CAP);
    } else {
      const k2 = k - RING_CAP, n2 = n - RING_CAP;
      rad = RING2; angleDeg = -90 + k2 * (360 / Math.max(n2, 1));
    }
    const a = angleDeg * Math.PI / 180;
    // keep every bead (with its 25u bracket ring) inside the 1000×720 board
    const x = Math.max(30, Math.min(970, A.x + Math.cos(a) * rad));
    const y = Math.max(30, Math.min(690, A.y + Math.sin(a) * rad));
    return { x, y };
  }
  function nodePos(node) {
    const list = state.nodes.filter((n) => n.domain === node.domain);
    return slotPos(node.domain, list.indexOf(node), list.length);
  }
  function ghostPos(domain) {
    const n = state.nodes.filter((x) => x.domain === domain).length;
    return slotPos(domain, n, n + 1);
  }
  function curveD(p1, p2) {
    const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
    const cx = mx + (CX - mx) * 0.22, cy = my + (CY - my) * 0.22;
    return {
      d: 'M ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) +
         ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
         ' ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1),
      bx: 0.25 * p1.x + 0.5 * cx + 0.25 * p2.x,
      by: 0.25 * p1.y + 0.5 * cy + 0.25 * p2.y
    };
  }

  // ────────────────────────────── toasts / tip / modals ──────────────────────────────
  function toast(msg, cls) {
    const wrap = $('#toast-wrap');
    const t = document.createElement('div');
    t.className = 'toast' + (cls ? ' ' + cls : '');
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 340); }, 3400);
  }
  let lastFocus = null;
  function focusFirstIn(modal) {
    const target = modal.querySelector('[data-autofocus]') || modal.querySelector('.modal-x') ||
      modal.querySelector('button, input, textarea, [tabindex]');
    if (target) { try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); } }
  }
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    if (!m.classList.contains('open')) lastFocus = document.activeElement;
    m.classList.add('open');
    setTimeout(() => { if (m.classList.contains('open')) focusFirstIn(m); }, 40);
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('open');
    if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }
    lastFocus = null;
  }

  const tip = $('#tip');
  function showTip(html, evt) { tip.innerHTML = html; tip.hidden = false; moveTip(evt); }
  function moveTip(evt) {
    const wrap = $('#board-wrap').getBoundingClientRect();
    const tw = tip.offsetWidth || 240, th = tip.offsetHeight || 80;
    let x = evt.clientX - wrap.left + 16;
    let y = evt.clientY - wrap.top + 16;
    if (x + tw > wrap.width - 8) x = evt.clientX - wrap.left - tw - 12;
    if (y + th > wrap.height - 8) y = evt.clientY - wrap.top - th - 12;
    tip.style.left = Math.max(8, x) + 'px';
    tip.style.top = Math.max(8, y) + 'px';
  }
  function hideTip() { tip.hidden = true; }

  // ────────────────────────────── rendering: header / left panel ──────────────────────────────
  function renderStats() {
    $('#stat-score').textContent = state.totalScore.toFixed(2);
    $('#stat-moves').textContent = String(state.moves.length);
    $('#stat-rank').textContent = E.ranks[state.rankIndex].name;

    // rank progress: a thin gold line along the foot of the top bar
    const n = state.moves.length;
    const avg = n ? state.totalScore / n : 0;
    const next = E.ranks[state.rankIndex + 1];
    const line = $('#rank-line');
    const rankEl = $('#stat-rank');
    if (next) {
      const pct = (Math.min(n / next.minMoves, 1) * 0.5 + Math.min(avg / next.minAvg, 1) * 0.5) * 100;
      line.style.width = (n === 0 ? 0 : Math.max(3, Math.round(pct))) + '%';
      rankEl.title = next.name + ' requires ' + next.minMoves + ' moves at an average of ' +
        next.minAvg.toFixed(1) + ' — you have ' + n + ' at ' + avg.toFixed(2) + '.';
    } else {
      line.style.width = '100%';
      rankEl.title = 'The highest seat in Castalia.';
    }
  }

  function renderDomains() {
    const counts = {};
    state.nodes.forEach((n) => { counts[n.domain] = (counts[n.domain] || 0) + 1; });
    $('#domain-list').innerHTML = DOMAIN_IDS.map((id) => {
      const d = DOMS[id], c = counts[id] || 0;
      return '<li><button type="button" class="domain-row' + (c ? ' has-beads' : '') + '" data-domain="' + id + '" style="' + domainStyle(id) + '" title="' + esc(d.keeper + ' · ' + d.name) + '">' +
        '<span class="domain-glyph">' + d.glyph + '</span>' +
        '<span class="domain-name">' + esc(d.latin) + '</span>' +
        '<span class="domain-count">' + (c || '') + '</span></button></li>';
    }).join('');
  }

  function renderThread() {
    const list = $('#thread-list');
    const empty = $('#thread-empty');
    const eyebrow = $('#thread-eyebrow');
    if (eyebrow) eyebrow.textContent = state.moves.length ? 'The Thread · ' + state.moves.length : 'The Thread';
    if (!state.moves.length) {
      list.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    list.innerHTML = state.moves.map((m, i) => {
      const fd = DOMS[m.fromDomain], td = DOMS[m.toDomain];
      return '<li><button type="button" class="thread-item' + (ui.selEdge === m.id ? ' sel' : '') + '" data-move="' + m.id + '" title="Review this move">' +
        '<span class="t-idx">' + (i + 1) + '</span>' +
        '<span class="t-main"><span class="t-title">' + esc(m.fromLabel) + ' → ' + esc(m.toLabel) + '</span>' +
        '<span class="t-sub">' + fd.glyph + ' ' + esc(fd.latin) + ' → ' + td.glyph + ' ' + esc(td.latin) + (m.crossings > 1 ? ' · ' + m.crossings + ' hops' : '') + '</span></span>' +
        '<span class="t-score">' + m.total.toFixed(1) + '</span></button></li>';
    }).join('');
  }

  function renderLadder() {
    const el = $('#ladder');
    if (!el) return;
    const n = state.moves.length;
    const avg = n ? state.totalScore / n : 0;
    const rows = E.ranks.map((r, i) => {
      const cls = i < state.rankIndex ? 'done' : i === state.rankIndex ? 'now' : '';
      const req = i === 0 ? '—' : r.minMoves + ' · ' + r.minAvg.toFixed(1);
      return '<li class="ladder-row ' + cls + '"><span class="ladder-pip"></span>' +
        '<span class="ladder-name">' + esc(r.name) + '</span>' +
        '<span class="ladder-req" title="moves · average required">' + req + '</span></li>';
    }).join('');
    const next = E.ranks[state.rankIndex + 1];
    let note;
    if (next) {
      const needMoves = Math.max(0, next.minMoves - n);
      const needAvg = Math.max(0, next.minAvg - avg);
      const bits = [];
      if (needMoves) bits.push(needMoves + ' more move' + (needMoves > 1 ? 's' : ''));
      if (needAvg > 0) bits.push('average ' + avg.toFixed(2) + ' → ' + next.minAvg.toFixed(1));
      if (n === 0) note = next.minMoves + ' moves at an average of ' + next.minAvg.toFixed(1) + ' to ' + next.name + '.';
      else note = bits.length ? bits.join(' · ') + ' to ' + next.name : next.name + ' is within reach.';
    } else {
      note = 'The highest seat in Castalia.';
    }
    if (state.totalScore > 0) note = state.totalScore.toFixed(2) + ' points · ' + note;
    el.innerHTML = rows + '<li class="ladder-note">' + esc(note) + '</li>';
  }

  // ────────────────────────────── rendering: board ──────────────────────────────
  const BRACKET_D = 'M -25 -15 L -25 -25 L -15 -25 M 15 -25 L 25 -25 L 25 -15 M 25 15 L 25 25 L 15 25 M -15 25 L -25 25 L -25 15';

  function renderBoard() {
    if (!state) return;
    const svg = $('#board');
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const FRAME = cssVar('--lcars-frame');
    const DATA = cssVar('--lcars-data');
    const FLASH = cssVar('--lcars-flash');

    // LCARS scanner grid
    const grid = svgEl('g', { stroke: DATA, 'stroke-opacity': 0.13, 'stroke-width': 1, 'pointer-events': 'none' });
    for (let x = 100; x < 1000; x += 100) grid.appendChild(svgEl('line', { x1: x, y1: 0, x2: x, y2: 720 }));
    for (let y = 90; y < 720; y += 90) grid.appendChild(svgEl('line', { x1: 0, y1: y, x2: 1000, y2: y }));
    svg.appendChild(grid);

    // reticle: station ellipse, inner ring, crosshair, spokes
    const ret = svgEl('g', { fill: 'none', 'pointer-events': 'none' });
    ret.appendChild(svgEl('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, stroke: DATA, 'stroke-opacity': 0.55, 'stroke-width': 1.5, 'stroke-dasharray': '12 6' }));
    ret.appendChild(svgEl('ellipse', { cx: CX, cy: CY, rx: RX * 0.62, ry: RY * 0.62, stroke: DATA, 'stroke-opacity': 0.2, 'stroke-width': 1 }));
    ret.appendChild(svgEl('line', { x1: 30, y1: CY, x2: 970, y2: CY, stroke: DATA, 'stroke-opacity': 0.25, 'stroke-width': 1 }));
    ret.appendChild(svgEl('line', { x1: CX, y1: 16, x2: CX, y2: 704, stroke: DATA, 'stroke-opacity': 0.25, 'stroke-width': 1 }));
    DOMAIN_IDS.forEach((id) => {
      const A = ANCHORS[id];
      ret.appendChild(svgEl('line', { x1: CX, y1: CY, x2: A.x.toFixed(1), y2: A.y.toFixed(1), stroke: DATA, 'stroke-opacity': 0.18, 'stroke-width': 1 }));
    });
    svg.appendChild(ret);

    // centre reticle
    const ctr = svgEl('g', { transform: 'translate(' + CX + ',' + CY + ')', fill: 'none', stroke: FRAME, 'stroke-width': 1.5, 'pointer-events': 'none' });
    ctr.appendChild(svgEl('rect', { x: -14, y: -14, width: 28, height: 28 }));
    ctr.appendChild(svgEl('line', { x1: -22, y1: 0, x2: -6, y2: 0 }));
    ctr.appendChild(svgEl('line', { x1: 6, y1: 0, x2: 22, y2: 0 }));
    ctr.appendChild(svgEl('line', { x1: 0, y1: -22, x2: 0, y2: -6 }));
    ctr.appendChild(svgEl('line', { x1: 0, y1: 6, x2: 0, y2: 22 }));
    svg.appendChild(ctr);

    // edges — flat LCARS lines with numbered markers
    const edgesLayer = svgEl('g');
    state.moves.forEach((m, i) => {
      const fromN = nodeById(m.fromNode), toN = nodeById(m.toNode);
      if (!fromN || !toN) return;
      const p1 = nodePos(fromN), p2 = nodePos(toN);
      const g = svgEl('g', { class: 'edge-group' + (ui.selEdge === m.id ? ' sel' : ''), 'data-move': m.id });
      g.appendChild(svgEl('line', { class: 'edge-hit', x1: p1.x.toFixed(1), y1: p1.y.toFixed(1), x2: p2.x.toFixed(1), y2: p2.y.toFixed(1) }));
      g.appendChild(svgEl('line', { class: 'edge', x1: p1.x.toFixed(1), y1: p1.y.toFixed(1), x2: p2.x.toFixed(1), y2: p2.y.toFixed(1) }));
      const bx = (p1.x + p2.x) / 2, by = (p1.y + p2.y) / 2;
      const badge = svgEl('g', { transform: 'translate(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')' });
      badge.appendChild(svgEl('circle', { class: 'badge-disc', r: 9 }));
      badge.appendChild(svgEl('text', { class: 'badge-text' }, String(i + 1)));
      g.appendChild(badge);

      g.addEventListener('mouseenter', (evt) => {
        showTip('<span class="tip-k">Move ' + (i + 1) + ' · ' + esc(DOMS[m.fromDomain].latin) + ' → ' + esc(DOMS[m.toDomain].latin) + '</span>' +
          '<span class="tip-t">' + esc(m.isoTitle) + '</span>' +
          '<span class="tip-d">via “' + esc(m.property) + '”<br>' + esc(m.resonance) + '</span>', evt);
      });
      g.addEventListener('mousemove', moveTip);
      g.addEventListener('mouseleave', hideTip);
      g.addEventListener('click', (evt) => { evt.stopPropagation(); hideTip(); selectMove(m.id); });
      edgesLayer.appendChild(g);
    });
    svg.appendChild(edgesLayer);

    const cur = currentNode();

    // ghost route (result preview) — a dashed straight line
    if (cur && ui.phase === 'result' && ui.result) {
      const p1 = nodePos(cur);
      const gp = ghostPos(ui.result.destDomain);
      svg.appendChild(svgEl('line', {
        x1: p1.x.toFixed(1), y1: p1.y.toFixed(1), x2: gp.x.toFixed(1), y2: gp.y.toFixed(1),
        stroke: FLASH, 'stroke-width': 1.6, 'stroke-dasharray': '5 5', 'pointer-events': 'none'
      }));
    }

    // anchors — flat LCARS discs with black glyph + designation
    DOMAIN_IDS.forEach((id) => {
      const d = DOMS[id], A = ANCHORS[id], col = domColor(id);
      const cls = 'anchor' + (ui.focusDomain === id ? ' focus' : '') +
        (ui.phase === 'idle' && ui.destDomain === id ? ' target' : '');
      const g = svgEl('g', { class: cls, transform: 'translate(' + A.x.toFixed(1) + ',' + A.y.toFixed(1) + ')' });
      g.appendChild(svgEl('circle', { class: 'anchor-target', r: 39, stroke: col }));
      g.appendChild(svgEl('circle', { class: 'anchor-disc', r: 30, fill: col }));
      g.appendChild(svgEl('text', { class: 'anchor-glyph', y: '4' }, d.glyph));
      g.appendChild(svgEl('text', { class: 'anchor-name', y: '18' }, d.latin.toUpperCase()));
      g.addEventListener('mouseenter', (evt) => {
        showTip('<span class="tip-k">' + esc(d.keeper) + '</span><span class="tip-t">' + esc(d.latin) + ' — ' + esc(d.name) + '</span>' +
          '<span class="tip-d">Click to open the Codex at this discipline.</span>', evt);
      });
      g.addEventListener('mousemove', moveTip);
      g.addEventListener('mouseleave', hideTip);
      g.addEventListener('click', (evt) => { evt.stopPropagation(); hideTip(); openCodex(id); });
      svg.appendChild(g);
    });

    // beads — flat circles, black glyph, blinking LCARS brackets on the origin
    state.nodes.forEach((node) => {
      const d = DOMS[node.domain];
      const p = nodePos(node);
      const isSel = ui.selNode === node.id;
      const isCur = node.id === state.currentOriginId;
      const col = domColor(node.domain);
      const g = svgEl('g', {
        class: 'node' + (isSel ? ' sel' : '') + (isCur ? ' current' : ''),
        transform: 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')',
        'data-node': node.id
      });
      if (isCur) g.appendChild(svgEl('path', { class: 'ring-origin', d: BRACKET_D }));
      g.appendChild(svgEl('circle', { class: 'ring-sel', r: 21 }));
      g.appendChild(svgEl('circle', { class: 'bead', r: 15.5, fill: col }));
      g.appendChild(svgEl('text', {
        style: 'font-family:var(--lcars-font);font-size:12px;font-weight:700;text-anchor:middle;fill:#000;pointer-events:none',
        y: '0.36em'
      }, d.glyph));
      g.appendChild(svgEl('circle', { r: 24, fill: 'transparent', 'pointer-events': 'all' }));

      g.addEventListener('mouseenter', (evt) => {
        showTip('<span class="tip-k">' + esc(d.keeper) + ' · ' + esc(d.latin) + '</span>' +
          '<span class="tip-t">' + esc(node.label) + '</span>' +
          '<span class="tip-d">' + esc(node.text) + '</span>', evt);
      });
      g.addEventListener('mousemove', moveTip);
      g.addEventListener('mouseleave', hideTip);
      g.addEventListener('click', (evt) => { evt.stopPropagation(); hideTip(); selectNode(node.id); });
      svg.appendChild(g);
    });

    // ghost bead
    if (cur && ui.phase === 'result' && ui.result) {
      const gp = ghostPos(ui.result.destDomain);
      const gg = svgEl('g', { class: 'ghost', transform: 'translate(' + gp.x.toFixed(1) + ',' + gp.y.toFixed(1) + ')', 'pointer-events': 'none' });
      gg.appendChild(svgEl('circle', { class: 'g-ring', r: 15.5 }));
      gg.appendChild(svgEl('text', { class: 'g-plus', y: '0.36em' }, '+'));
      svg.appendChild(gg);
    }

    // designation of the current bead (radially outward from its anchor)
    if (cur) {
      const p = nodePos(cur);
      const A = ANCHORS[cur.domain];
      const dx = p.x - A.x, dy = p.y - A.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      let tx = p.x + ux * 30, ty = p.y + uy * 32;
      const anchorAttr = ux < -0.35 ? 'end' : ux > 0.35 ? 'start' : 'middle';
      if (anchorAttr === 'end') tx -= 6;
      if (anchorAttr === 'start') tx += 6;
      tx = Math.max(60, Math.min(940, tx));
      ty = Math.max(26, Math.min(700, ty));
      const tag = svgEl('text', { class: 'tag', x: tx.toFixed(1), y: ty.toFixed(1), 'text-anchor': anchorAttr, 'dominant-baseline': 'middle' }, trunc(cur.label, 30));
      svg.appendChild(tag);
    }
  }

  // ────────────────────────────── rendering: move desk ──────────────────────────────
  function suggestionChips() {
    const n = PROPERTY_SUGGESTIONS.length;
    const out = [];
    const base = (ui.chipSeed * 5) % n;
    for (let i = 0; i < 3; i++) out.push(PROPERTY_SUGGESTIONS[(base + i * 7) % n]);
    return out;
  }

  function renderDesk() {
    const idle = $('#desk-idle'), res = $('#desk-result'), footer = $('#desk-footer');
    if (!state) return;
    if (ui.phase === 'result' && ui.result) {
      idle.hidden = true; res.hidden = false;
      renderDeskResult();
      footer.hidden = false;
    } else {
      res.hidden = true; idle.hidden = false;
      footer.hidden = true;
      renderDeskIdle();
    }
  }

  function renderDeskIdle() {
    const origin = currentNode();
    if (!origin) return;
    const od = DOMS[origin.domain];

    const destBtns = DOMAIN_IDS.map((id) => {
      const d = DOMS[id];
      const isOrigin = id === origin.domain;
      const hops = E.hopsBetween(origin.domain, id);
      const sel = ui.destDomain === id ? ' selected' : '';
      return '<button type="button" class="dest-btn' + sel + (isOrigin ? ' origin-here' : '') + '" data-dest="' + id + '"' +
        (isOrigin ? ' disabled' : '') + ' aria-pressed="' + (ui.destDomain === id ? 'true' : 'false') + '" style="' + domainStyle(id) + '" title="' + esc(d.keeper + ' — ' + (hops === 1 ? 'direct pathway' : 'route of ' + hops + ' hops')) + '">' +
        '<span class="d-glyph">' + d.glyph + '</span>' +
        '<span class="d-name">' + esc(d.latin) + '</span>' +
        '<span class="d-hops">' + (isOrigin ? 'origin' : (hops === 1 ? 'direct' : hops + ' hops')) + '</span></button>';
    }).join('');

    let routeHtml = '';
    if (ui.destDomain) {
      const hops = E.hopsBetween(origin.domain, ui.destDomain);
      if (hops === 1) {
        const pair = E.pairFor(origin.domain, ui.destDomain);
        routeHtml = '<div class="route-preview">Direct pathway · <b>' + esc(DOMS[pair.a].latin) + ' ↔ ' + esc(DOMS[pair.b].latin) + '</b>. Fifteen isomorphisms await your property.</div>';
      } else {
        const route = E.routeDomains(origin.domain, ui.destDomain) || [];
        const mids = route.slice(1, -1).map((d) => '<b>' + esc(DOMS[d].latin) + '</b>').join(' → ');
        routeHtml = '<div class="route-preview"><span class="rp-hops">No direct transformer</span> — the thread will pass through ' + mids + '. ' + (route.length - 1) + ' hops, each with its own six stages.</div>';
      }
    }

    const chips = suggestionChips().map((p) =>
      '<button type="button" class="chip" data-prop="' + esc(p) + '">' + esc(p) + '</button>'
    ).join('');

    $('#desk-idle').innerHTML =
      '<div class="origin-card" style="' + domainStyle(origin.domain) + '">' +
        '<div class="origin-tag"><span class="step">I</span><span class="mini-glyph">' + od.glyph + '</span>Origin bead · ' + esc(od.latin) + '</div>' +
        '<div class="origin-title">' + esc(origin.label) + '</div>' +
        '<div class="origin-sub">' + esc(od.keeper) + '</div>' +
        '<p class="origin-text">' + esc(origin.text) + '</p>' +
      '</div>' +
      '<div class="field-label"><span><span class="step">II</span>Destination discipline</span><span class="hint">choose a crossing</span></div>' +
      '<div class="dest-grid">' + destBtns + '</div>' +
      routeHtml +
      '<div class="field-label"><span><span class="step">III</span>Structural property</span><button type="button" class="mini" data-act="shuffle">↻ another suggestion</button></div>' +
      '<input id="prop-input" type="text" maxlength="140" autocomplete="off" spellcheck="false" value="' + esc(ui.property) + '" placeholder="Name the structure that carries across…">' +
      '<div class="chips">' + chips + '</div>' +
      '<p class="field-hint" id="prop-hint"></p>' +
      '<button type="button" class="btn-transform" id="btn-transform" data-act="transform">Perform the Transformation <span class="bt-arrow" aria-hidden="true">→</span></button>';

    const inp = $('#prop-input');
    inp.addEventListener('input', (e) => { ui.property = e.target.value; updatePropUI(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        const btn = $('#btn-transform');
        if (btn && !btn.disabled) doTransform();
      }
    });
    updatePropUI();
  }

  function updatePropUI() {
    const inp = $('#prop-input');
    if (!inp) return;
    const len = inp.value.trim().length;
    const hint = $('#prop-hint');
    const btn = $('#btn-transform');
    if (btn) btn.disabled = !(ui.destDomain && len >= 10);
    if (hint) {
      if (len === 0) hint.textContent = 'At least ten characters — name the structure, not the resemblance.';
      else if (len < 10) hint.textContent = len + ' / 10 characters';
      else hint.textContent = 'The engine will search fifteen isomorphisms for a home.';
      hint.classList.toggle('warn', len > 0 && len < 10);
    }
  }

  function fillProperty(p) {
    ui.property = p;
    const inp = $('#prop-input');
    if (inp) { inp.value = p; updatePropUI(); inp.focus(); }
  }

  function selectDest(id) {
    const origin = currentNode();
    if (!origin || id === origin.domain) return;
    ui.destDomain = id;
    ui.phase = 'idle';
    ui.result = null;
    renderDesk();
    renderBoard();
  }

  function doTransform() {
    const origin = currentNode();
    const prop = (ui.property || '').trim();
    if (!origin || !ui.destDomain || prop.length < 10) return;
    let res;
    try {
      res = E.transform({
        originLabel: origin.label,
        originText: origin.text,
        fromDomain: origin.domain,
        toDomain: ui.destDomain,
        property: prop
      });
    } catch (err) { toast(err.message); return; }
    if (!res) { toast('No pathway joins those disciplines.'); return; }
    ui.result = res;
    ui.chosenIsoId = res.hops[0].iso.id;
    ui.resonance = res.resonance;
    ui.phase = 'result';
    ui.pipeline = { res: res, hop: 0 };
    hideTip();
    refresh();
    const scroll = $('#desk-scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function chooseCandidate(isoId) {
    const origin = currentNode();
    const prop = (ui.property || '').trim();
    if (!origin || !ui.destDomain) return;
    let res;
    try {
      res = E.transform({
        originLabel: origin.label, originText: origin.text,
        fromDomain: origin.domain, toDomain: ui.destDomain,
        property: prop, forcedIsoId: isoId
      });
    } catch (err) { toast(err.message); return; }
    if (!res) return;
    ui.result = res;
    ui.chosenIsoId = isoId;
    ui.resonance = res.resonance;
    ui.pipeline = { res: res, hop: 0 };
    refresh();
  }

  function revise() {
    ui.phase = 'idle';
    ui.result = null;
    ui.chosenIsoId = null;
    ui.pipeline = null;
    refresh();
  }

  function renderDeskResult() {
    const res = ui.result;
    if (!res) return;
    const origin = currentNode();
    const h0 = res.hops[0];
    const pair = E.pairBySlug[h0.pairSlug];
    const domFrom = DOMS[h0.from], domTo = DOMS[h0.to];

    const seq = [h0.from].concat(res.hops.map((h) => h.to));
    const pathline = seq.map((id, i) => {
      const d = DOMS[id];
      return '<span class="path-node' + (i === seq.length - 1 ? ' dest' : '') + '" style="' + domainStyle(id) + '">' +
        '<span class="p-glyph">' + d.glyph + '</span>' + esc(d.latin) + '</span>' +
        (i < seq.length - 1 ? '<span class="path-arrow">→</span>' : '');
    }).join('');

    const candHtml = (res.candidates || []).map((c) => {
      const sel = c.iso.id === ui.chosenIsoId ? ' sel' : '';
      const s = E.getSide(c.iso, h0.from, pair), t = E.getSide(c.iso, h0.to, pair);
      return '<button type="button" class="cand' + sel + '" data-act="cand" data-iso="' + esc(c.iso.id) + '">' +
        '<span class="cand-radio"></span>' +
        '<span class="cand-main"><span class="cand-title">' + esc(c.iso.title) + '</span>' +
        '<span class="cand-sub">' + esc(s.short) + ' → ' + esc(t.short) + '</span></span>' +
        '<span class="cand-conf">' + Math.round(c.iso.confidence * 100) + '%</span>' +
        '<span class="cand-bar"><i style="width:' + Math.round(c.iso.confidence * 100) + '%"></i></span></button>';
    }).join('');

    let hopList = '';
    if (res.hops.length > 1) {
      hopList = '<div class="hop-list">' + res.hops.map((h, i) =>
        '<div class="hop-row"><span class="h-n">' + (i + 1) + '</span>' +
        '<span class="h-route">' + DOMS[h.from].glyph + ' ' + esc(DOMS[h.from].latin) + ' → ' + DOMS[h.to].glyph + ' ' + esc(DOMS[h.to].latin) + '</span>' +
        '<span class="h-iso">' + esc(h.iso.title) + ' → ' + esc(h.destLabel) + '</span></div>'
      ).join('') + '</div>';
    }

    $('#desk-result').innerHTML =
      '<div class="field-label"><span>The crossing</span><span class="hint">' + (res.hops.length > 1 ? res.hops.length + ' hops' : 'direct') + ' · attuned ' + res.confidence.toFixed(2) + '</span></div>' +
      '<div class="pathline">' + pathline + '</div>' +
      hopList +
      '<div class="field-label"><span>The isomorphism</span><span class="hint">the thread the engine found</span></div>' +
      '<div class="cand-list">' + candHtml + '</div>' +
      '<div class="iso-detail">' +
        '<div class="iso-k">' + esc(h0.iso.title) + '</div>' +
        '<p class="iso-rule">' + esc(h0.iso.rule) + '</p>' +
        '<dl class="iso-sides">' +
          '<div><dt>' + esc(domFrom.latin) + ' — origin</dt><dd><b>' + esc(h0.srcSide.short) + '</b>' + esc(h0.srcSide.text) + '</dd></div>' +
          '<div><dt>' + esc(domTo.latin) + ' — horizon</dt><dd><b>' + esc(h0.dstSide.short) + '</b>' + esc(h0.dstSide.text) + '</dd></div>' +
        '</dl>' +
      '</div>' +
      '<div class="dest-preview" style="' + domainStyle(res.destDomain) + '">' +
        '<span class="dp-mark" aria-hidden="true">' + DOMS[res.destDomain].glyph + '</span>' +
        '<div class="dp-k">The bead to be added' + (res.hops.length > 1 ? ' · after ' + res.hops.length + ' crossings' : '') + '</div>' +
        '<div class="dest-name">' + esc(res.destLabel) + '</div>' +
        '<p class="dest-text">' + esc(res.destText) + '</p>' +
      '</div>' +
      '<label class="field-label" for="res-input"><span>Resonance</span><span class="hint">why the light passes through</span></label>' +
      '<textarea id="res-input" rows="3" maxlength="320">' + esc(ui.resonance) + '</textarea>' +
      '<p class="field-hint">Origin: ' + esc(origin.label) + ' · ' + esc(domFrom.latin) + ' → ' + esc(DOMS[res.destDomain].latin) + '</p>';
  }

  // ────────────────────────────── rendering: pipeline ──────────────────────────────
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  function renderPipeline() {
    const stage = $('#stage');
    if (!ui.pipeline) {
      stage.classList.remove('pipeline-open');
      return;
    }
    const res = ui.pipeline.res;
    const hopIdx = Math.max(0, Math.min(ui.pipeline.hop, res.hops.length - 1));
    const hop = res.hops[hopIdx];

    stage.classList.add('pipeline-open');
    $('#pipeline-path').textContent = res.hops.map((h) => DOMS[h.from].latin + ' → ' + DOMS[h.to].latin).join('  ·  ');
    $('#attune-val').textContent = res.confidence.toFixed(3);
    const bar = $('#attune-bar');
    bar.style.width = '0%';
    requestAnimationFrame(() => { bar.style.width = Math.round(res.confidence * 100) + '%'; });

    const tabs = $('#pipeline-tabs');
    if (res.hops.length > 1) {
      tabs.hidden = false;
      tabs.innerHTML = res.hops.map((h, i) =>
        '<button type="button" class="hop-tab' + (i === hopIdx ? ' sel' : '') + '" data-hop="' + i + '">Hop ' + (i + 1) + ' · ' + esc(DOMS[h.from].latin) + ' → ' + esc(DOMS[h.to].latin) + '</button>'
      ).join('');
    } else {
      tabs.hidden = true;
      tabs.innerHTML = '';
    }

    const body = $('#pipeline-body');
    body.innerHTML = hop.pipeline.steps.map((s, i) => {
      const tipText = 'IN — ' + s.input + '\nOUT — ' + s.output;
      return '<article class="stage-card" data-roman="' + ROMAN[i] + '" title="' + esc(tipText) + '">' +
        '<div class="sc-head"><span class="sc-name">' + ROMAN[i] + ' · ' + s.stage + '</span><span class="sc-conf">' + s.confidence.toFixed(2) + '</span></div>' +
        '<div class="sc-rule' + (i === 2 ? ' ital' : '') + '">' + esc(s.rule) + '</div>' +
        '<div class="sc-thread">' + esc(s.thread) + '</div>' +
        '<div class="sc-foot"><span class="sc-dot"></span><span class="sc-bar"><i style="width:' + Math.round(s.confidence * 100) + '%"></i></span></div>' +
      '</article>';
    }).join('');
    Array.from(body.children).forEach((el, i) => {
      setTimeout(() => el.classList.add('show'), 40 + i * 70);
    });
  }

  // ────────────────────────────── rendering: inspector ──────────────────────────────
  function renderInspector() {
    const box = $('#inspector');
    if (!box) return;
    if (ui.selNode && state) {
      const n = nodeById(ui.selNode);
      if (!n) { box.hidden = true; box.innerHTML = ''; return; }
      const d = DOMS[n.domain];
      const isCur = n.id === state.currentOriginId;
      box.innerHTML =
        '<div class="insp-k">' + esc(d.keeper) + '</div>' +
        '<div class="insp-title">' + esc(n.label) + '</div>' +
        '<div class="insp-sub">' + d.glyph + ' ' + esc(d.latin) + ' · ' + esc(d.name) + (n.opening ? ' · opening motif' : '') + '</div>' +
        '<p class="insp-text">' + esc(n.text) + '</p>' +
        '<div class="insp-actions">' +
          (isCur ? '' : '<button type="button" class="btn gold" data-act="set-origin">Continue the thread from this bead</button>') +
          '<button type="button" class="btn ghost" data-act="close-insp">Close</button>' +
        '</div>';
      box.hidden = false;
      return;
    }
    if (ui.selEdge && state) {
      const m = state.moves.find((x) => x.id === ui.selEdge);
      if (!m) { box.hidden = true; box.innerHTML = ''; return; }
      const idx = state.moves.indexOf(m) + 1;
      box.innerHTML =
        '<div class="insp-k">Move ' + idx + ' · ' + esc(DOMS[m.fromDomain].latin) + ' → ' + esc(DOMS[m.toDomain].latin) + '</div>' +
        '<div class="insp-title">' + esc(m.isoTitle) + '</div>' +
        '<div class="insp-sub">' + esc(m.fromLabel) + ' → ' + esc(m.toLabel) + '</div>' +
        '<p class="insp-text"><b>Via:</b> ' + esc(m.property) + '</p>' +
        '<p class="insp-quote">“' + esc(m.resonance) + '”</p>' +
        '<div class="insp-scores">' +
          '<div><b>' + m.dimensions.elegance + '</b><span>Elegance</span></div>' +
          '<div><b>' + m.dimensions.fertility + '</b><span>Fertility</span></div>' +
          '<div><b>' + m.dimensions.surprise + '</b><span>Surprise</span></div>' +
          '<div><b>' + m.dimensions.recursion + '</b><span>Recursion</span></div>' +
        '</div>' +
        '<div class="insp-meta">Total ' + m.total.toFixed(2) + ' · attunement ' + m.confidence.toFixed(2) + ' · ' + m.crossings + ' boundar' + (m.crossings > 1 ? 'ies' : 'y') + ' crossed</div>' +
        '<div class="insp-actions">' +
          '<button type="button" class="btn ghost" data-act="branch-move">Continue from the arrival bead</button>' +
          '<button type="button" class="btn ghost" data-act="close-insp">Close</button>' +
        '</div>';
      box.hidden = false;
      return;
    }
    box.hidden = true;
    box.innerHTML = '';
  }

  // ────────────────────────────── selection actions ──────────────────────────────
  function selectNode(id) {
    ui.selNode = id;
    ui.selEdge = null;
    renderBoard();
    renderThread();
    renderInspector();
  }
  function selectMove(id) {
    ui.selEdge = id;
    ui.selNode = null;
    renderBoard();
    renderThread();
    renderInspector();
  }
  function clearInspector() {
    if (!ui.selNode && !ui.selEdge) return;
    ui.selNode = null;
    ui.selEdge = null;
    renderBoard();
    renderThread();
    renderInspector();
  }
  function setOrigin(nodeId) {
    const n = nodeById(nodeId);
    if (!n) return;
    state.currentOriginId = n.id;
    resetMoveUi();
    save();
    refresh();
    toast('Origin moved — the next move begins from “' + n.label + '”.');
  }

  // ────────────────────────────── commit & scoring ──────────────────────────────
  function commit() {
    const res = ui.result;
    if (!res) return;
    const origin = currentNode();
    const resonance = (ui.resonance || '').trim();
    if (resonance.length < 15) {
      toast('Give the resonance a little more breath — fifteen characters at least.');
      const ta = $('#res-input');
      if (ta) { ta.focus(); const v = ta.value; ta.value = ''; ta.value = v; }
      return;
    }
    const ctx = {
      degree: E.degree,
      seenDomains: new Set(state.nodes.map((n) => n.domain)),
      seenConcepts: new Set(state.nodes.map((n) => n.label))
    };
    const sc = E.scoreMove({
      crossings: res.route.length,
      confidence: res.confidence,
      toDomain: res.destDomain,
      destLabel: res.destLabel,
      property: res.property,
      resonance: resonance
    }, ctx);

    const node = {
      id: 'n' + (state.nodes.length + 1),
      label: res.destLabel,
      text: res.destText,
      domain: res.destDomain,
      opening: false
    };
    const move = {
      id: 'm' + (state.moves.length + 1),
      fromNode: origin.id, toNode: node.id,
      fromDomain: origin.domain, toDomain: node.domain,
      fromLabel: origin.label, toLabel: node.label,
      property: res.property, resonance: resonance,
      isoId: res.hops[0].iso.id, isoTitle: res.hops[0].iso.title, pairSlug: res.hops[0].pairSlug,
      hops: res.hops.map((h) => ({ pairSlug: h.pairSlug, from: h.from, to: h.to, isoTitle: h.iso.title, confidence: h.confidence, destLabel: h.destLabel })),
      confidence: res.confidence,
      dimensions: sc.dimensions, breakdown: sc.breakdown, total: sc.total, notes: sc.notes,
      ts: Date.now()
    };

    state.nodes.push(node);
    state.moves.push(move);
    state.totalScore = Math.round((state.totalScore + sc.total) * 100) / 100;
    state.currentOriginId = node.id;

    let promo = null;
    const p = E.promotion(state);
    if (p) { state.rankIndex = p.rankIndex; promo = p; }

    // clear the desk for the next move, keep the pipeline visible
    ui.phase = 'idle';
    ui.destDomain = null;
    ui.property = '';
    ui.result = null;
    ui.chosenIsoId = null;
    ui.resonance = '';
    ui.selNode = null;
    ui.selEdge = null;

    save();
    refresh();
    animateArrival(origin.id, node.id);
    showScorePop(sc, state.moves.length, promo);
    if (promo) setTimeout(() => toast('Promoted to ' + promo.name + ' — ' + promo.blurb, 'gold'), 1200);
  }

  function showScorePop(sc, moveNo, promo) {
    const pop = $('#score-pop');
    const dims = [['Elegance', 'elegance'], ['Fertility', 'fertility'], ['Surprise', 'surprise'], ['Recursion', 'recursion']];
    pop.innerHTML =
      '<div class="sp-head"><span class="sp-k">Move ' + moveNo + ' committed</span>' +
      (promo ? '<span class="sp-k" style="color:var(--gold-hi)">· ' + esc(promo.name) + '</span>' : '') +
      '<span class="sp-total">+' + sc.total.toFixed(2) + '</span></div>' +
      '<div class="sp-dims">' + dims.map((d) =>
        '<div class="sp-dim"><div class="d-top"><span class="d-name">' + d[0] + '</span><span class="d-val">' + sc.dimensions[d[1]] + '</span></div>' +
        '<div class="sp-bar"><i style="width:' + (sc.dimensions[d[1]] * 10) + '%"></i></div>' +
        '<div class="d-note">' + esc(sc.notes[d[1]]) + '</div></div>'
      ).join('') + '</div>';
    pop.hidden = false;
    clearTimeout(ui.scoreTimer);
    ui.scoreTimer = setTimeout(() => { pop.hidden = true; }, 9500);
  }

  function animateArrival(fromId, toId) {
    const svg = $('#board');
    const a = nodeById(fromId), b = nodeById(toId);
    if (!a || !b) return;
    const p1 = nodePos(a), p2 = nodePos(b);
    const c = curveD(p1, p2);
    const g = svgEl('g', { 'pointer-events': 'none' });
    const dot = svgEl('circle', { r: 8, fill: domColor(b.domain), opacity: 0.95 });
    dot.appendChild(svgEl('animateMotion', { dur: '0.9s', path: c.d, calcMode: 'spline', keyPoints: '0;1', keyTimes: '0;1', keySplines: '0.3 0.1 0.3 1', fill: 'freeze' }));
    dot.appendChild(svgEl('animate', { attributeName: 'opacity', values: '1;1;0.2', keyTimes: '0;0.85;1', dur: '1s', fill: 'freeze' }));
    g.appendChild(dot);
    const ring = svgEl('circle', { cx: p2.x.toFixed(1), cy: p2.y.toFixed(1), r: 16, fill: 'none', stroke: domColor(b.domain), 'stroke-width': 1.5, opacity: 0.85 });
    ring.appendChild(svgEl('animate', { attributeName: 'r', from: '16', to: '48', dur: '0.8s', begin: '0.8s', fill: 'freeze' }));
    ring.appendChild(svgEl('animate', { attributeName: 'opacity', from: '0.85', to: '0', dur: '0.8s', begin: '0.8s', fill: 'freeze' }));
    g.appendChild(ring);
    svg.appendChild(g);
    setTimeout(() => { if (g.parentNode) g.parentNode.removeChild(g); }, 1900);
  }

  // ────────────────────────────── refresh ──────────────────────────────
  function refresh() {
    if (!state) return;
    renderStats();
    renderDomains();
    renderThread();
    renderLadder();
    renderInspector();
    renderDesk();
    renderBoard();
    renderPipeline();
  }

  // ────────────────────────────── intro / new game ──────────────────────────────
  function dealMotifs() {
    const domains = DOMAIN_IDS.slice();
    for (let i = domains.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = domains[i]; domains[i] = domains[j]; domains[j] = t;
    }
    const picks = [];
    for (const d of domains) {
      if (picks.length >= 3) break;
      const labels = SEED_LABELS[d] || [];
      let c = null;
      for (let tries = 0; tries < 5 && !c; tries++) {
        const label = labels[Math.floor(Math.random() * labels.length)];
        c = CONCEPT_INDEX[d + '|' + label] || null;
      }
      if (!c) {
        const rep = (E.repertoire[d] || [])[0];
        if (rep) c = CONCEPT_INDEX[d + '|' + rep] || { label: rep, text: rep, domain: d };
      }
      if (c) picks.push({ domain: d, label: c.label, text: c.text });
    }
    return picks;
  }

  function openIntro(mode) {
    ui.introMode = mode;
    ui.introMotifs = dealMotifs();
    ui.introSel = null;
    renderIntro();
    openModal('modal-intro');
  }

  function renderIntro() {
    const mode = ui.introMode;
    const motifs = ui.introMotifs;
    const body = $('#intro-body');
    body.innerHTML =
      '<div class="intro-wrap">' +
        '<div class="intro-kicker">' + (mode === 'first' ? 'Castalia · Year of the Game' : 'A new Game') + '</div>' +
        '<h2 class="intro-title" id="intro-title">' + (mode === 'first' ? 'The glass bead is in your hand.' : 'Begin again.') + '</h2>' +
        '<p class="intro-lede">' + (mode === 'first'
          ? 'You are a student of Castalia. A bead is a concept; a move is a transformation that carries a structure across a boundary into another discipline. Choose an <em>opening motif</em> — the first bead of your Game.'
          : 'Choose an opening motif for the new Game. Your current thread will be set aside.') + '</p>' +
        '<div class="intro-steps"><span><i>I</i>Choose a bead</span><span><i>II</i>Name the structure</span><span><i>III</i>Cross the boundary</span></div>' +
        '<div class="intro-label"><span>Choose an opening motif</span><button type="button" class="mini" data-act="redeal">↻ deal another three</button></div>' +
        '<div class="motif-grid">' + motifs.map((c, i) => {
          const d = DOMS[c.domain];
          return '<button type="button" class="motif-card' + (ui.introSel === i ? ' sel' : '') + '" data-act="pick-motif" data-i="' + i + '"' + (i === 0 ? ' data-autofocus' : '') + ' style="' + domainStyle(c.domain) + '">' +
            '<span class="motif-dom"><span class="m-glyph">' + d.glyph + '</span>' + esc(d.latin) + ' · ' + esc(d.name) + '</span>' +
            '<span class="motif-name">' + esc(c.label) + '</span>' +
            '<span class="motif-text">' + esc(c.text) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="intro-foot">' +
          (ui.introSel != null
            ? '<button type="button" class="btn gold" data-act="start-game">Enter Castalia</button>'
            : '<span class="intro-note">Select a motif to begin.</span>') +
          '<span class="spacer"></span>' +
          '<button type="button" class="btn ghost" data-act="open-help">How to Play</button>' +
          (mode === 'new' && state ? '<button type="button" class="btn ghost" data-act="close-intro">Cancel</button>' : '') +
        '</div>' +
      '</div>';
  }

  function startGame(seed) {
    state = {
      v: 2,
      nodes: [{ id: 'n1', label: seed.label, text: seed.text, domain: seed.domain, opening: true }],
      moves: [],
      totalScore: 0,
      rankIndex: 0,
      currentOriginId: 'n1',
      sealed: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    ui = freshUi();
    closeModal('modal-intro');
    save();
    refresh();
    toast('Your opening motif: “' + seed.label + '” — ' + DOMS[seed.domain].latin + '.');
  }

  // ────────────────────────────── codex ──────────────────────────────
  function openCodex(preselectDomain) {
    if (preselectDomain) {
      const p = E.pairs.find((x) => x.a === preselectDomain || x.b === preselectDomain);
      if (p) { ui.codexPair = p.slug; ui.codexQuery = ''; $('#codex-search').value = ''; }
    }
    renderCodexSide();
    renderCodexContent();
    openModal('modal-codex');
  }

  function renderCodexSide() {
    const groups = [
      ['The Eleven · original Castalian pathways', E.pairs.filter((p) => p.group === 'original')],
      ['The Coda Eight · code joined to every discipline', E.pairs.filter((p) => p.group === 'coda')]
    ];
    $('#codex-side').innerHTML = groups.map((g) =>
      '<div class="codex-group">' + esc(g[0]) + '</div>' +
      g[1].map((p) => {
        const a = DOMS[p.a], b = DOMS[p.b];
        return '<button type="button" class="codex-pair' + (ui.codexPair === p.slug && !ui.codexQuery ? ' sel' : '') + '" data-pair="' + p.slug + '">' +
          '<span class="cp-glyphs"><span style="color:' + domColor(a.id) + '">' + a.glyph + '</span><span style="color:' + domColor(b.id) + '">' + b.glyph + '</span></span>' +
          '<span class="cp-name">' + esc(a.latin) + ' ↔ ' + esc(b.latin) + '</span>' +
          '<span class="cp-count">' + p.isos.length + '</span></button>';
      }).join('')
    ).join('');
  }

  function canTracePair(pair) {
    if (!state) return false;
    const cur = currentNode();
    return !!cur && (pair.a === cur.domain || pair.b === cur.domain);
  }

  function isoCardHTML(pair, iso) {
    const a = DOMS[pair.a], b = DOMS[pair.b];
    const trace = canTracePair(pair)
      ? '<button type="button" class="iso-trace" data-act="trace" data-slug="' + pair.slug + '">Open in Move Desk →</button>'
      : '';
    return '<article class="iso-card">' +
      '<div class="iso-card-head"><h4>' + esc(iso.title) + '</h4><span class="conf-pill">' + iso.confidence.toFixed(2) + '</span></div>' +
      '<div class="iso-sides">' +
        '<div class="iso-side" style="--dc:' + domColor(a.id) + '"><span class="side-tag"><span class="sg">' + a.glyph + '</span>' + esc(a.latin) + '</span><p>' + esc(iso.a) + '</p></div>' +
        '<div class="iso-mid">↔</div>' +
        '<div class="iso-side" style="--dc:' + domColor(b.id) + '"><span class="side-tag"><span class="sg">' + b.glyph + '</span>' + esc(b.latin) + '</span><p>' + esc(iso.b) + '</p></div>' +
      '</div>' +
      '<p class="iso-rule">' + esc(iso.rule) + '</p>' +
      '<div class="iso-card-foot"><span class="mono">' + esc(iso.id) + '</span>' + trace + '</div>' +
    '</article>';
  }

  function renderCodexContent() {
    const content = $('#codex-content');
    const q = ui.codexQuery.trim().toLowerCase();
    if (q) {
      const hits = [];
      for (const p of E.pairs) {
        for (const iso of p.isos) {
          const hay = (iso.title + ' ' + iso.a + ' ' + iso.b + ' ' + iso.rule + ' ' + iso.aShort + ' ' + iso.bShort).toLowerCase();
          if (hay.indexOf(q) !== -1) hits.push({ p: p, iso: iso });
        }
      }
      content.innerHTML =
        '<div class="search-hits-note">' + hits.length + ' of 285 isomorphisms match “' + esc(ui.codexQuery.trim()) + '”</div>' +
        (hits.length
          ? hits.slice(0, 80).map((h) => isoCardHTML(h.p, h.iso)).join('')
          : '<div class="codex-empty">Nothing in the Codex answers to that word. Try “return”, “symmetry”, “memory”, “limit”, “code”.</div>');
      return;
    }
    const pair = E.pairBySlug[ui.codexPair] || E.pairs[0];
    const a = DOMS[pair.a], b = DOMS[pair.b];
    content.innerHTML =
      '<div class="codex-head">' +
        '<div class="ch-title"><span class="g" style="color:' + domColor(a.id) + '">' + a.glyph + '</span>' + esc(a.latin) +
        ' <span style="color:var(--faint);font-weight:400">↔</span> ' +
        '<span class="g" style="color:' + domColor(b.id) + '">' + b.glyph + '</span>' + esc(b.latin) + '</div>' +
        '<div class="ch-sub">' + (pair.group === 'coda' ? 'A Coda pathway' : 'An original Castalian pathway') + ' · fifteen isomorphisms</div>' +
      '</div>' +
      pair.isos.map((iso) => isoCardHTML(pair, iso)).join('');
  }

  function tracePair(slug) {
    const pair = E.pairBySlug[slug];
    const cur = currentNode();
    if (!pair || !cur) return;
    if (pair.a !== cur.domain && pair.b !== cur.domain) {
      toast('This pathway does not touch your origin discipline.');
      return;
    }
    const other = pair.a === cur.domain ? pair.b : pair.a;
    ui.destDomain = other;
    ui.phase = 'idle';
    ui.result = null;
    closeModal('modal-codex');
    refresh();
    toast('Pathway set: ' + DOMS[cur.domain].latin + ' → ' + DOMS[other].latin + '. Name the structure.');
    const scroll = $('#desk-scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  // ────────────────────────────── seal ──────────────────────────────
  function openSeal() {
    if (!state) return;
    if (!state.moves.length) { toast('Nothing to seal yet — perform a transformation first.'); return; }
    renderSeal();
    openModal('modal-seal');
  }

  function renderSeal() {
    const avg = state.moves.length ? state.totalScore / state.moves.length : 0;
    const visited = new Set(state.nodes.map((n) => n.domain)).size;
    $('#seal-body').innerHTML =
      '<div class="intro-kicker">Ludus Sollemnis · The Knecht Protocol</div>' +
      '<h3 class="seal-title" id="seal-title">Seal the Game</h3>' +
      '<p class="seal-sub">The thread so far — ' + state.moves.length + ' move' + (state.moves.length === 1 ? '' : 's') + ', ' + state.nodes.length + ' beads, ' + visited + ' of 9 disciplines visited.</p>' +
      '<div class="seal-stats">' +
        '<div class="seal-stat"><b>' + state.totalScore.toFixed(2) + '</b><span>Total score</span></div>' +
        '<div class="seal-stat"><b>' + avg.toFixed(2) + '</b><span>Average</span></div>' +
        '<div class="seal-stat"><b>' + esc(E.ranks[state.rankIndex].name) + '</b><span>Rank</span></div>' +
        '<div class="seal-stat"><b>' + state.moves.length + '</b><span>Moves</span></div>' +
      '</div>' +
      '<p class="seal-q">How does this Game return to life?</p>' +
      '<p class="seal-note">Knecht’s warning: a Game sealed from the world is only Castalia. Name one thing this play has changed in how you see or act outside it.</p>' +
      '<textarea id="seal-input" rows="3" maxlength="400" placeholder="One sentence is enough." data-autofocus></textarea>' +
      '<div id="seal-verdict"></div>' +
      '<div class="commit-row" style="margin-top:14px">' +
        '<button type="button" class="btn-commit" data-act="seal-now">Seal the Game</button>' +
        '<button type="button" class="btn-revise" data-close="modal-seal">Return</button>' +
      '</div>';
  }

  function sealNow() {
    const input = $('#seal-input');
    const app = (input && input.value ? input.value : '').trim();
    const quoted = app.replace(/[.\s]+$/, '');
    const verdict = app.length >= 20 ? 'life' : 'castalian';
    state.sealed.push({
      application: app, verdict: verdict, ts: Date.now(),
      moves: state.moves.length, total: state.totalScore
    });
    save();
    $('#seal-verdict').innerHTML = verdict === 'life'
      ? '<div class="seal-verdict"><div class="sv-k">The verdict · Knecht’s blessing</div>' +
        '<div class="sv-t">The Game returns to life.</div>' +
        '<div class="sv-d">You named a way the play steps out of Castalia and back into the world: “' + esc(quoted) + '”. The bead is glass; the hand that holds it is real.</div></div>'
      : '<div class="seal-verdict"><div class="sv-k">The verdict · Castalian</div>' +
        '<div class="sv-t">A beautiful chamber, sealed.</div>' +
        '<div class="sv-d">No return to life was named. Knecht would ask: what did this play change out there? You may seal again whenever you can answer.</div></div>';
    toast('The Game has been sealed.');
  }

  // ────────────────────────────── events ──────────────────────────────
  function bindStatic() {
    // header
    $('#btn-theme').addEventListener('click', () => cyclePalette());
    $('#btn-codex').addEventListener('click', () => openCodex());
    $('#btn-help').addEventListener('click', () => openModal('modal-help'));
    $('#btn-seal').addEventListener('click', openSeal);
    $('#btn-new').addEventListener('click', () => openIntro('new'));
    $('#pipeline-close').addEventListener('click', () => {
      ui.pipeline = null;
      $('#stage').classList.remove('pipeline-open');
    });

    // left panel
    $('#domain-list').addEventListener('click', (e) => {
      const row = e.target.closest('.domain-row');
      if (!row) return;
      focusDomain(row.dataset.domain);
    });
    $('#thread-list').addEventListener('click', (e) => {
      const item = e.target.closest('.thread-item');
      if (!item) return;
      selectMove(item.dataset.move);
    });

    // move desk — idle
    $('#desk-idle').addEventListener('click', (e) => {
      const dest = e.target.closest('.dest-btn');
      if (dest && !dest.disabled) { selectDest(dest.dataset.dest); return; }
      const chip = e.target.closest('.chip');
      if (chip) { fillProperty(chip.dataset.prop); return; }
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'shuffle') { ui.chipSeed++; renderDeskIdle(); }
      else if (act.dataset.act === 'transform') doTransform();
    });

    // move desk — result
    $('#desk-result').addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'cand') chooseCandidate(act.dataset.iso);
    });
    $('#desk-footer').addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'revise') revise();
      else if (act.dataset.act === 'commit') commit();
    });
    $('#desk-result').addEventListener('input', (e) => {
      if (e.target && e.target.id === 'res-input') ui.resonance = e.target.value;
    });

    // pipeline tabs
    $('#pipeline-tabs').addEventListener('click', (e) => {
      const tab = e.target.closest('.hop-tab');
      if (!tab || !ui.pipeline) return;
      ui.pipeline.hop = parseInt(tab.dataset.hop, 10) || 0;
      renderPipeline();
    });

    // inspector
    $('#inspector').addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'close-insp') clearInspector();
      else if (act.dataset.act === 'set-origin') setOrigin(ui.selNode);
      else if (act.dataset.act === 'branch-move') {
        const m = state.moves.find((x) => x.id === ui.selEdge);
        if (m) setOrigin(m.toNode);
      }
    });

    // intro
    $('#intro-body').addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      const a = act.dataset.act;
      if (a === 'redeal') {
        ui.introMotifs = dealMotifs();
        ui.introSel = null;
        renderIntro();
      } else if (a === 'pick-motif') {
        ui.introSel = parseInt(act.dataset.i, 10);
        renderIntro();
      } else if (a === 'start-game') {
        if (ui.introSel == null) return;
        const m = ui.introMotifs[ui.introSel];
        if (m) startGame(m);
      } else if (a === 'open-help') {
        openModal('modal-help');
      } else if (a === 'close-intro') {
        closeModal('modal-intro');
      }
    });

    // codex
    $('#codex-side').addEventListener('click', (e) => {
      const btn = e.target.closest('.codex-pair');
      if (!btn) return;
      ui.codexPair = btn.dataset.pair;
      ui.codexQuery = '';
      $('#codex-search').value = '';
      renderCodexSide();
      renderCodexContent();
    });
    $('#codex-content').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act="trace"]');
      if (!btn) return;
      tracePair(btn.dataset.slug);
    });
    $('#codex-search').addEventListener('input', (e) => {
      ui.codexQuery = e.target.value;
      renderCodexSide();
      renderCodexContent();
    });

    // seal
    $('#seal-body').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act="seal-now"]');
      if (btn) sealNow();
    });

    // modal closing
    $$('.modal').forEach((m) => {
      m.addEventListener('mousedown', (e) => {
        if (e.target === m && m.id !== 'modal-intro') closeModal(m.id);
      });
      m.addEventListener('click', (e) => {
        const c = e.target.closest('[data-close]');
        if (c) closeModal(c.dataset.close);
      });
    });
    document.addEventListener('keydown', (e) => {
      const openModals = $$('.modal.open');
      if (e.key === 'Tab' && openModals.length) {
        const open = openModals[openModals.length - 1];
        const f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', open)
          .filter((el) => !el.disabled && el.offsetParent !== null);
        if (f.length) {
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && (document.activeElement === first || !open.contains(document.activeElement))) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
        return;
      }
      if (e.key === 'Escape') {
        openModals.forEach((m) => {
          if (m.id !== 'modal-intro' || state) closeModal(m.id);
        });
        clearInspector();
        return;
      }
      // keyboard shortcuts (ignored while typing)
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);
      if (!typing && !openModals.length && state) {
        if (e.key === '/') { e.preventDefault(); openCodex(); }
        else if (e.key === '?') { e.preventDefault(); openModal('modal-help'); }
        else if (e.key === 't' || e.key === 'T') { e.preventDefault(); cyclePalette(); }
      }
    });

    // clicking empty board clears selection
    $('#board').addEventListener('click', () => { hideTip(); clearInspector(); });
  }

  function focusDomain(id) {
    if (!state) return;
    ui.focusDomain = id;
    renderBoard();
    const d = DOMS[id];
    const n = state.nodes.filter((x) => x.domain === id).length;
    toast(d.keeper + ' · ' + d.name + ' — ' + (n ? n + ' bead' + (n > 1 ? 's' : '') + ' on the board' : 'no bead yet') + '.');
    setTimeout(() => {
      if (ui.focusDomain === id) { ui.focusDomain = null; renderBoard(); }
    }, 2200);
  }

  // ────────────────────────────── boot ──────────────────────────────
  function init() {
    paletteInit();
    paintThemeLabel();
    bindStatic();
    if (load()) {
      ui = freshUi();
      ui.phase = 'idle';
      refresh();
      setTimeout(() => toast('Session resumed — the thread continues.'), 450);
    } else {
      openIntro('first');
    }
  }

  init();
})();
