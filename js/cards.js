/* ══════════════════════════════════════════════════════════════════════════
   THE DECK — one LCARS playing card per transformation (isomorphism).
   19 pathway themes × 15 isomorphisms = 285 cards.
   Each pathway is fixed to one colour from the 16 LCARS 2027 palettes
   (css/lcars-2027.css); that hex becomes the card's --tc.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const cat = window.GBGCatalog;
  if (!cat) return;

  const DOMS = {};
  cat.domains.forEach((d) => { DOMS[d.id] = d; });

  /* ── 19 transformation themes → 19 LCARS 2027 palette colours ─────────── */
  const THEMES = {
    'math-music':         { pal: 'Luminous Blue',     role: 'frame',     hex: '#629AE8' },
    'math-philosophy':    { pal: 'Dusk Indigo',       role: 'secondary', hex: '#B293D1' },
    'music-language':     { pal: 'Riso Fluorescent',  role: 'data',      hex: '#ED5EA5' },
    'history-philosophy': { pal: 'Champagne Warm',    role: 'primary',   hex: '#D68C41' },
    'nature-math':        { pal: 'Digital Earth',     role: 'frame',     hex: '#A3BA5E' },
    'philosophy-language':{ pal: 'Mineral Greige',    role: 'data-2',    hex: '#9284AD' },
    'nature-music':       { pal: 'Bio Teal',          role: 'frame',     hex: '#3BDCA7' },
    'technology-math':    { pal: 'Eclipse Neon',      role: 'primary',   hex: '#19C3E5' },
    'medicine-nature':    { pal: 'Matcha Clay',       role: 'secondary', hex: '#84CD7D' },
    'history-music':      { pal: 'Clay Terracotta',   role: 'frame',     hex: '#CC8865' },
    'philosophy-music':   { pal: 'Butter Cherry',     role: 'frame',     hex: '#EDD55E' },
    'code-math':          { pal: 'Deep Teal',         role: 'frame',     hex: '#39B9C5' },
    'code-music':         { pal: 'Pop Pink',          role: 'frame',     hex: '#E05199' },
    'code-language':      { pal: 'Olive Botanical',   role: 'frame',     hex: '#95AC52' },
    'code-philosophy':    { pal: 'Heat Map',          role: 'frame',     hex: '#A855F7' },
    'code-technology':    { pal: 'Energy Orange',     role: 'frame',     hex: '#EF8A42' },
    'code-nature':        { pal: 'Digital Earth',     role: 'primary',   hex: '#7BA63F' },
    'code-history':       { pal: 'Champagne Warm',    role: 'secondary', hex: '#E2CFB5' },
    'code-medicine':      { pal: 'Pop Pink',          role: 'secondary', hex: '#E598AC' }
  };

  /* ── icon set (24×24, stroke = currentColor) ──────────────────────────── */
  const ICONS = {
    cycle: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/>',
    recursion: '<path d="M4 12a8 8 0 0 1 13.7-5.6"/><path d="M20 12a8 8 0 0 1-13.7 5.6"/><path d="M18 3v4h-4"/><path d="M6 21v-4h4"/>',
    spiral: '<path d="M12 12a2 2 0 1 1 2-2 4 4 0 0 1-3.6 3.9A6 6 0 0 1 4.6 8 8 8 0 0 1 12 0.6 10 10 0 0 1 21.4 10"/>',
    mirror: '<path d="M12 3v18" stroke-dasharray="2 3"/><path d="M9 6 4 12l5 6z"/><path d="M15 6l5 6-5 6z"/>',
    wave: '<path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>',
    infinity: '<path d="M18.2 8c5.1 0 5.1 8 0 8-5.1 0-7.1-8-12.7-8-4.6 0-4.6 8 0 8 5.6 0 7.6-8 12.7-8z"/>',
    tree: '<path d="M12 4v5M12 9 6 14M12 9l6 5M6 14v6M18 14v6"/><circle cx="12" cy="4" r="1.2"/><circle cx="6" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/>',
    network: '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="8" r="2.2"/><circle cx="11" cy="18" r="2.2"/><path d="M7 7.2 17 8.5M6 8 10 16M18 10.2 12.4 16.6"/>',
    lattice: '<circle cx="5" cy="5" r="1.5"/><circle cx="12" cy="5" r="1.5"/><circle cx="19" cy="5" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="19" r="1.5"/><circle cx="12" cy="19" r="1.5"/><circle cx="19" cy="19" r="1.5"/>',
    balance: '<path d="M12 4v16M5 8h14M5 8l-3 6h6zM19 8l-3 6h6zM8 20h8"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 5 5.5 5 9s-5 4-5 9M17 3c0 5-5 5.5-5 9s5 4 5 9"/>',
    key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v3M20 12v2"/>',
    code: '<path d="M8 6 3 12l5 6M16 6l5 6-5 6M14 4l-4 16"/>',
    pulse: '<path d="M2 12h5l2-7 4 14 2-7h7"/>',
    leaf: '<path d="M4 20c0-9 7-16 16-16 0 9-7 16-16 16zM4 20c4-6 8-9 12-11"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12 4 7.5"/>',
    orbit: '<circle cx="12" cy="12" r="2.6"/><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-28 12 12)"/><circle cx="20" cy="7" r="1.3"/>',
    scatter: '<circle cx="5" cy="8" r="1.4"/><circle cx="9" cy="16" r="1.4"/><circle cx="14" cy="5" r="1.4"/><circle cx="17" cy="12" r="1.4"/><circle cx="19" cy="19" r="1.4"/><circle cx="12" cy="11" r="1.4"/><circle cx="7" cy="20" r="1.4"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5"/>',
    book: '<path d="M4 5c2.7-1 5.3-1 8 1 2.7-2 5.3-2 8-1v14c-2.7-1-5.3-1-8 1-2.7-2-5.3-2-8-1zM12 6v14"/>',
    arrow: '<path d="M4 12h14M13 6l6 6-6 6"/>',
    eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
    lens: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
    spark: '<path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.1"/><circle cx="15.5" cy="8.5" r="1.1"/><circle cx="12" cy="12" r="1.1"/><circle cx="8.5" cy="15.5" r="1.1"/><circle cx="15.5" cy="15.5" r="1.1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };

  /* keyword → icon rules. Scored: title ×5, short labels ×2; if nothing
     matches, definitions + rule break the tie. For a coda pathway the "code"
     icon is suppressed — code is the home discipline there, not a motif. */
  const RULES = [
    ['recursion', /self[- ]?ref|recursi|\bcanon\b|fugue|feedback|meta-|strange loop|hermeneutic circle|m[oö]bius|ouroboros/i],
    ['spiral', /spiral|phyllotax|fibonacci|golden (?:ratio|angle|proportion)|nautilus/i],
    ['orbit', /orbit|planet|\bstars?\b|cosmos|celestial|kepler|solar|gravity/i],
    ['cycle', /cyclic|\bcycles?\b|cyclical|dialecti|thesis|antithesis|rotat|revolv|revolution|round trip|returns? to/i],
    ['mirror', /symmetr|mirror|\bdual\w*|invers|reflect|reciproc|complement/i],
    ['wave', /\bwaves?\b|oscill|vibrat|harmon|frequen|resonanc|\bchords?\b|interval|overtone|undertone|spectrum|timbre|\btones?\b/i],
    ['infinity', /limit|infinit|converg|asymptot|unbounded/i],
    ['tree', /hierarch|\btrees?\b|branch|nest(?:ing|ed)?\b|strata|stratif|\blevels?\b|lineage|taxonom|rooted/i],
    ['network', /network|\bgraphs?\b|\bnodes?\b|\bweb\b|\bmesh\b|connect|distribut/i],
    ['lattice', /lattice|crystal|\bgrid\b|matrix|tessell|\barrays?\b|honeycomb|tiling|periodic table/i],
    ['balance', /equilib|balance|conserv|proportion|homeostas|trade-?off|ethic|utilit|virtue|phronesis/i],
    ['hourglass', /hourglass|\bmemory\b|aging|entropy|season|forget|persistence/i],
    ['clock', /chronolog|\btime\b|tempo|\bclock\b|calendar|\bera\b|century|longue dur|histor/i],
    ['key', /cipher|cryptograph|encrypt|decrypt|\blocks?\b|secret|semaphore|alphabet|semiot|signif|\bsigns?\b/i],
    ['code', /algorithm|comput|machine|lambda|program|syntax|compil|turing|\bcode\b|typing|software|parsing|parser/i],
    ['pulse', /pulse|rhythm|\bbeats?\b|breath|heart|\bflows?\b|current|circulat|chemotaxis/i],
    ['leaf', /\bleaf|leaves|plant|growth|\bseeds?\b|evol|ecolog|species|metabol|\bcells?\b|organism|\bgenes?\b|venation|forest|photosynth/i],
    ['cube', /\bcubes?\b|geometr|topolog|surface|manifold|dimension|volume|polyhedr|\bshapes?\b/i],
    ['scatter', /probabilit|random|stochast|\bnoise\b|chaos|statis|scatter|brownian/i],
    ['layers', /sediment|archaeolog|geolog|stratum|\bstack|depth|deposit|palimpsest|stratif/i],
    ['book', /narrat|\bstory\b|\bplot\b|myth|literature|\bpoem|verse\b|grammar|novel|writing|hermeneut|epistem/i],
    ['eye', /observ|vision|\blight\b|perspect|optic|\blens\b|\bview\b|framing|perception|phenomenolog|appearance/i],
    ['dice', /game theory|strateg|market|trade|exchange|econom|auction|dilemma|\bgame\b/i],
    ['arrow', /\bmaps?\b|morphism|operator|projection|\bpaths?\b|\broutes?\b|translat|isomorph/i],
    ['spark', /spark|energy|\bforce\b|power|thermo|\bheat\b|temperature|wildfire|ignit|fire\b/i]
  ];
  const reCount = (text, re) => {
    const m = String(text || '').match(re);
    return m ? m.length : 0;
  };

  function pickIcon(iso, pair) {
    const title = iso.title;
    const labels = [iso.aShort, iso.bShort].join(' ');
    const hay = [iso.rule, iso.a, iso.b].join(' ');
    const coda = pair && (pair.a === 'coda' || pair.b === 'coda');
    let best = null, bs = 0, best2 = null, bs2 = 0;
    for (let i = 0; i < RULES.length; i++) {
      const name = RULES[i][0], re = RULES[i][1];
      if (coda && name === 'code') continue;
      const s = 5 * reCount(title, re) + 2 * reCount(labels, re);
      if (s > bs) { bs = s; best = name; }
      const s2 = reCount(hay, re);
      if (s2 > bs2) { bs2 = s2; best2 = name; }
    }
    return best || best2 || 'lens';
  }

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const squash = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  const pad2 = (n) => (n < 10 ? '0' + n : '' + n);

  function svgIcon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.lens) + '</svg>';
  }

  function pairLabel(pair, withGlyphs) {
    const a = DOMS[pair.a], b = DOMS[pair.b];
    if (!withGlyphs) return esc(a.latin) + ' ↔ ' + esc(b.latin);
    return '<i class="i">' + esc(a.glyph) + '</i> ' + esc(a.latin) + ' ↔ <i class="i">' + esc(b.glyph) + '</i> ' + esc(b.latin);
  }

  let seq = 0;
  function cardHTML(iso, k, pair, theme, themeNo) {
    const icon = pickIcon(iso, pair);
    const a = DOMS[pair.a], b = DOMS[pair.b];
    const n = pad2(k + 1);
    const conf = Math.max(0, Math.min(1, Number(iso.confidence) || 0));
    const confTxt = conf.toFixed(2);
    const searchBlob = squash([
      iso.title, iso.a, iso.b, iso.aShort, iso.bShort, iso.rule, iso.id,
      a.latin, b.latin, theme.pal, pair.slug
    ].join(' ')).toLowerCase();
    seq++;
    return '' +
      '<article class="card" id="card-' + esc(iso.id) + '" data-slug="' + esc(pair.slug) + '" data-text="' + esc(searchBlob) + '" style="--tc:' + theme.hex + '" aria-label="' + esc(squash(iso.title)) + '">' +
        '<header class="c-top">' +
          '<span class="c-top-l">' + pairLabel(pair, true) + '</span>' +
          '<span class="c-top-r">' + n + ' / 15</span>' +
        '</header>' +
        '<div class="c-meter" aria-hidden="true"><i style="width:' + Math.round(conf * 100) + '%"></i></div>' +
        '<div class="c-body">' +
          '<div class="c-mark" aria-hidden="true">' + svgIcon(icon) + '</div>' +
          '<div class="c-head">' +
            '<div class="c-icon" aria-hidden="true">' + svgIcon(icon) + '</div>' +
            '<div class="c-headmid">' +
              '<span class="c-kicker">Transformation ' + n + ' / 15</span>' +
              '<span class="c-kicker2">Pathway ' + pad2(themeNo) + ' · ' + esc(theme.pal) + '</span>' +
            '</div>' +
            '<span class="c-rank" aria-hidden="true">' + n + '</span>' +
          '</div>' +
          '<h3 class="c-title">' + esc(squash(iso.title)) + '</h3>' +
          '<div class="c-sides">' +
            '<div class="c-side"><span class="c-tag">A</span><div class="c-sidetxt"><b>' + esc(a.latin) + '</b><p>' + esc(squash(iso.a || iso.aShort)) + '</p></div></div>' +
            '<div class="c-side"><span class="c-tag">B</span><div class="c-sidetxt"><b>' + esc(b.latin) + '</b><p>' + esc(squash(iso.b || iso.bShort)) + '</p></div></div>' +
          '</div>' +
          '<div class="c-rule"><span class="c-rule-k">Formal rule</span><p>' + esc(squash(iso.rule)) + '</p></div>' +
          '<div class="c-foot">' +
            '<div class="c-foot-l">' +
              '<span class="c-conf">Confidence <b>' + confTxt + '</b></span>' +
              '<span class="c-pal">LCARS 2027 · ' + esc(theme.pal) + '</span>' +
              '<span class="c-id">' + esc(iso.id) + '</span>' +
            '</div>' +
            '<div class="c-rot" aria-hidden="true"><span>' + n + '</span>' + svgIcon(icon) + '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function render() {
    const deck = document.getElementById('deck');
    const legend = document.getElementById('legend-list');
    if (!deck || !legend) return;
    let html = '';
    let legendHtml = '';
    cat.pairs.forEach((pair, i) => {
      const theme = THEMES[pair.slug] || { pal: 'Luminous Blue', hex: '#629AE8' };
      const themeNo = i + 1;
      legendHtml += '<button type="button" class="legend-chip" data-theme="' + esc(pair.slug) + '" style="--tc:' + theme.hex + '" title="' + esc(theme.pal) + ' · ' + esc(theme.role) + ' · ' + theme.hex + '">' +
        '<span class="dot" aria-hidden="true"></span>' + pairLabel(pair, false) +
        '<span class="pal">' + esc(theme.pal) + '</span></button>';
      html += '<section class="thm" data-slug="' + esc(pair.slug) + '" style="--tc:' + theme.hex + '" aria-label="' + esc(pairLabel(pair, false)) + '">' +
        '<header class="thm-head">' +
          '<span class="thm-no">' + pad2(themeNo) + '</span>' +
          '<h2 class="thm-name">' + pairLabel(pair, true) + '</h2>' +
          '<span class="thm-pal">' + esc(theme.pal) + ' · ' + theme.hex + '</span>' +
          '<span class="thm-count">' + pair.isos.length + ' cards</span>' +
        '</header>' +
        '<div class="card-grid">' +
          pair.isos.map((iso, k) => cardHTML(iso, k, pair, theme, themeNo)).join('') +
        '</div>' +
      '</section>';
    });
    // Safe: catalog data is static and trusted; every interpolated field is passed through esc() above.
    deck.innerHTML = html + '<div class="deck-empty" id="deck-empty" hidden>No cards match that description. Clear the search or choose another theme.</div>';
    legend.innerHTML = legendHtml;

    document.getElementById('deck-total').textContent = String(seq);

    const filter = { theme: null, terms: [] };
    const search = document.getElementById('card-search');
    const count = document.getElementById('deck-count');
    const empty = document.getElementById('deck-empty');
    const sections = Array.from(deck.querySelectorAll('.thm'));
    const chips = Array.from(legend.querySelectorAll('.legend-chip'));

    function applyFilter() {
      let visible = 0;
      sections.forEach((sec) => {
        const slug = sec.dataset.slug;
        const themeOn = !filter.theme || filter.theme === slug;
        let n = 0;
        sec.querySelectorAll('.card').forEach((card) => {
          let ok = themeOn;
          if (ok && filter.terms.length) {
            const text = card.dataset.text || '';
            ok = filter.terms.every((t) => text.indexOf(t) !== -1);
          }
          card.hidden = !ok;
          if (ok) n++;
        });
        sec.hidden = n === 0;
        const c = sec.querySelector('.thm-count');
        if (c) c.textContent = n + (n === 1 ? ' card' : ' cards');
        visible += n;
      });
      count.textContent = visible + (visible === 1 ? ' card' : ' cards');
      empty.hidden = visible > 0;
      chips.forEach((ch) => ch.classList.toggle('sel', ch.dataset.theme === filter.theme));
    }

    function setTheme(slug) {
      filter.theme = (filter.theme === slug) ? null : slug;
      applyFilter();
    }

    chips.forEach((ch) => ch.addEventListener('click', () => setTheme(ch.dataset.theme)));

    if (search) {
      search.addEventListener('input', () => {
        filter.terms = search.value.toLowerCase().split(/\s+/).filter(Boolean);
        applyFilter();
      });
    }
    const reset = document.getElementById('deck-reset');
    if (reset) reset.addEventListener('click', () => {
      filter.theme = null;
      filter.terms = [];
      if (search) search.value = '';
      applyFilter();
    });
    const print = document.getElementById('deck-print');
    if (print) print.addEventListener('click', () => window.print());

    applyFilter();
    if (location.hash && location.hash.indexOf('#card-') === 0) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 60);
    }
  }

  /* single-card API — used by card.html and by the PNG render pipeline */
  window.GBGCards = {
    cardHTML: function (isoId) {
      for (let i = 0; i < cat.pairs.length; i++) {
        const pair = cat.pairs[i];
        const k = pair.isos.findIndex((x) => x.id === isoId);
        if (k !== -1) {
          const theme = THEMES[pair.slug] || { pal: 'Luminous Blue', role: 'frame', hex: '#629AE8' };
          return cardHTML(pair.isos[k], k, pair, theme, i + 1);
        }
      }
      return '';
    },
    ids: function () { return cat.pairs.reduce((all, p) => all.concat(p.isos.map((x) => x.id)), []); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
