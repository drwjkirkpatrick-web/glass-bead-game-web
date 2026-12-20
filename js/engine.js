/*
 * The Glass Bead Game — transformation engine
 * Ported and extended from glass-bead-game-v26:
 *   - 19 domain-pair transformers, 190 isomorphisms (catalog.js)
 *   - keyword-scored isomorphism matching (origin concept + structural property)
 *   - full 6-stage pipeline: PARSE → TAG → MAP → PROJECT → COMPOSE → VERIFY
 *   - pathway selector: direct + multi-hop routing through the domain graph
 *   - scoring: elegance, fertility, surprise, recursion  (0.30 / 0.25 / 0.25 / 0.20)
 *   - Castalian rank progression
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./catalog.js'));
  else root.GBGEngine = factory(root.GBGCatalog);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (CAT) {
  'use strict';

  // ────────────────────────────── utilities ──────────────────────────────
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const round2 = (v) => Math.round(v * 100) / 100;
  const round3 = (v) => Math.round(v * 1000) / 1000;

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function normalize(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function stem(w) {
    if (w.length <= 3) return w;
    if (/ies$/.test(w)) return w.slice(0, -3) + 'y';
    return w.replace(/(ing|ed|es|s)$/, '');
  }

  const STOPWORDS = new Set((
    'the a an and or but of to in on for with as by from at into over under between within without ' +
    'through against is are was were be been being it its this that these those their there here ' +
    'not no nor so if then than too very can may might must shall will would could should do does ' +
    'did done have has had having we you they he she i our your his her them us also more most less ' +
    'least such other another each every some any all both few many much own same only just about ' +
    'above below after before again further once during out off up down what which who whom whose'
  ).split(/\s+/));

  function tokenize(s) {
    const out = [];
    for (const raw of normalize(s).split(/[^a-z0-9]+/)) {
      if (raw.length < 3 || STOPWORDS.has(raw)) continue;
      out.push(stem(raw));
    }
    return out;
  }

  function unique(arr) { return Array.from(new Set(arr)); }

  function wordsOf(s) {
    const set = new Set();
    for (const raw of normalize(s).split(/[^a-z0-9]+/)) {
      if (!raw) continue;
      set.add(raw);
      set.add(stem(raw));
    }
    return set;
  }

  // ────────────────────────────── catalog helpers ──────────────────────────────
  const DOM = {};
  CAT.domains.forEach((d, i) => { DOM[d.id] = Object.assign({ index: i }, d); });
  const DOMAIN_IDS = CAT.domains.map(d => d.id);
  const PAIR_BY_SLUG = {};
  const PAIR_BY_EDGE = {};
  const ADJ = {};
  for (const p of CAT.pairs) {
    PAIR_BY_SLUG[p.slug] = p;
    PAIR_BY_EDGE[p.a + '|' + p.b] = p;
    PAIR_BY_EDGE[p.b + '|' + p.a] = p;
    (ADJ[p.a] = ADJ[p.a] || []).push({ to: p.b, slug: p.slug });
    (ADJ[p.b] = ADJ[p.b] || []).push({ to: p.a, slug: p.slug });
  }
  const DEGREE = {};
  DOMAIN_IDS.forEach(d => { DEGREE[d] = (ADJ[d] || []).length; });

  function pairFor(d1, d2) { return PAIR_BY_EDGE[d1 + '|' + d2] || null; }

  function getSide(iso, domain, pair) {
    if (domain === pair.a) return { text: iso.a, short: iso.aShort };
    if (domain === pair.b) return { text: iso.b, short: iso.bShort };
    throw new Error('domain ' + domain + ' not in pair ' + pair.slug);
  }

  // ────────────────────────────── pathway selector ──────────────────────────────
  /** Shortest hop count between two domains (BFS). */
  function hopsBetween(from, to) {
    if (from === to) return 0;
    const seen = new Set([from]);
    let frontier = [[from, 0]];
    while (frontier.length) {
      const [cur, d] = frontier.shift();
      if (cur === to) return d;
      for (const e of ADJ[cur] || []) {
        if (seen.has(e.to)) continue;
        seen.add(e.to);
        frontier.push([e.to, d + 1]);
      }
    }
    return Infinity;
  }

  /** One shortest domain route from → to (array of domain ids). */
  function routeDomains(from, to) {
    if (from === to) return [from];
    const prev = { [from]: null };
    const q = [from];
    while (q.length) {
      const cur = q.shift();
      if (cur === to) break;
      for (const e of ADJ[cur] || []) {
        if (e.to in prev) continue;
        prev[e.to] = cur;
        q.push(e.to);
      }
    }
    if (!(to in prev)) return null;
    const path = [];
    let c = to;
    while (c) { path.unshift(c); c = prev[c]; }
    return path;
  }

  /** Every shortest edge-route from → to (capped), each: [{from,to,slug}]. */
  function routesBetween(from, to) {
    if (from === to) return [];
    // distances from `from`
    const dist = { [from]: 0 };
    const q = [from];
    while (q.length) {
      const cur = q.shift();
      for (const e of ADJ[cur] || []) {
        if (!(e.to in dist)) { dist[e.to] = dist[cur] + 1; q.push(e.to); }
      }
    }
    if (!(to in dist)) return [];
    const targetDist = dist[to];
    const routes = [];
    (function dfs(cur, edges) {
      if (routes.length >= 8) return;
      if (cur === to) { routes.push(edges.slice()); return; }
      for (const e of ADJ[cur] || []) {
        if (dist[e.to] === dist[cur] + 1 && dist[e.to] <= targetDist) {
          edges.push({ from: cur, to: e.to, slug: e.slug });
          dfs(e.to, edges);
          edges.pop();
        }
      }
    })(from, []);
    return routes;
  }

  // ────────────────────────────── isomorphism matching ──────────────────────────────
  /**
   * Rank the 10 isomorphisms of a pair for a given origin concept + property.
   * Mirrors glass-bead-game-v26 scoring: concept words ×2, property words ×3,
   * +5 when the origin concept appears verbatim. Deterministic.
   */
  function matchIsos(pair, originConcept, property, extraText) {
    const conT = unique(tokenize(originConcept + ' ' + (extraText || '')));
    const propT = unique(tokenize(property || ''));
    const lc = normalize(originConcept).trim();

    const scored = pair.isos.map((iso) => {
      const words = wordsOf(iso.title + ' ' + iso.a + ' ' + iso.b + ' ' + iso.rule);
      let score = 0;
      const hits = [];
      for (const t of conT) if (words.has(t)) { score += 2; hits.push(t); }
      for (const t of propT) if (words.has(t)) { score += 3; hits.push(t); }
      if (lc.length > 4 && normalize(iso.a + ' ' + iso.b + ' ' + iso.rule).includes(lc)) score += 5;
      return { iso, score, hits: unique(hits), confidence: iso.confidence };
    });

    scored.sort((x, y) => (y.score - x.score) || (y.confidence - x.confidence));
    return scored;
  }

  // ────────────────────────────── six-stage pipeline ──────────────────────────────
  const PRIMITIVES = [
    'generators, relations, and invariants',
    'elements, operations, and identities',
    'motifs, transformations, and recurrences',
    'premises, inferences, and consequences',
    'structures, symmetries, and fixed points',
    'signals, transformations, and conserved quantities',
    'forms, functions, and limits',
    'rules, exceptions, and emergent orders'
  ];
  const TAGS = [
    'element:abstract; operation:binary; invariant:structural',
    'figure:pattern; function:transformational; field:relational',
    'premise:given; inference:valid; conclusion:necessary',
    'token:formal; relation:recursive; order:hierarchical',
    'part:local; whole:global; relation:self-similar',
    'state:initial; operator:generative; orbit:closed',
    'sign:arbitrary; code:shared; meaning:emergent',
    'cause:efficient; form:final; process:reversible'
  ];

  const STAGE_DEFS = [
    { key: 'PARSE',   mult: 0.95, rule: 'Structural decomposition into generators and relations' },
    { key: 'TAG',     mult: 0.93, rule: 'Type assignment via domain ontology' },
    { key: 'MAP',     mult: 1.00, rule: null },
    { key: 'PROJECT', mult: 0.92, rule: 'Coordinate projection preserving metric invariants' },
    { key: 'COMPOSE', mult: 0.94, rule: 'Composition under associative operation preserving isomorphism class' },
    { key: 'VERIFY',  mult: 0.90, rule: 'Inverse homomorphism check: φ⁻¹(φ(x)) ≈ x within tolerance ε' }
  ];

  function buildPipeline(pair, iso, fromDomain, toDomain, originConcept, property) {
    const base = iso.confidence;
    const src = getSide(iso, fromDomain, pair);
    const dst = getSide(iso, toDomain, pair);
    const srcL = DOM[fromDomain].latin;
    const dstL = DOM[toDomain].latin;
    const h = hashStr(iso.id + '|' + originConcept);
    const prim = PRIMITIVES[h % PRIMITIVES.length];
    const tags = TAGS[(h >> 3) % TAGS.length];
    const prop = (property || '').trim() || 'the form that carries across';

    const copy = {
      PARSE: {
        input: `${originConcept} (${srcL})`,
        output: `primitive ${srcL.toLowerCase()} components: ${prim}`,
        thread: `We first ask: what are the building blocks of ${originConcept}? What are its atoms, and which of them carry “${prop}”?`
      },
      TAG: {
        input: `primitive components of ${originConcept}`,
        output: `tagged roles: ${tags}`,
        thread: `Each atom carries a label — not merely a name, but a role it plays in the larger structure.`
      },
      MAP: {
        input: `tagged ${srcL.toLowerCase()} primitives`,
        output: `corresponding ${dstL.toLowerCase()} primitives via ${iso.title.replace(/\s+↔\s+/g, ' ↔ ')}`,
        thread: `Now we cross the bridge: the ${srcL} structure “${src.short}” maps to the ${dstL} structure “${dst.short}” through the rule: ${iso.rule}`
      },
      PROJECT: {
        input: `mapped ${dstL.toLowerCase()} primitives`,
        output: `projected into ${dstL.toLowerCase()} parameter space`,
        thread: `The mapped elements are placed in their new home — not arbitrarily, but according to the deep symmetries they share.`
      },
      COMPOSE: {
        input: `projected ${dstL.toLowerCase()} elements`,
        output: `coherent ${dstL.toLowerCase()} structure: ${dst.short}`,
        thread: `The fragments are assembled into a whole — a ${dstL.toLowerCase()} object that breathes with the same rhythm as its ${srcL.toLowerCase()} twin.`
      },
      VERIFY: {
        input: `composed ${dstL.toLowerCase()} structure`,
        output: `inverse map confirms structural fidelity: ${src.short}`,
        thread: `We turn the glass bead over, looking back through it to ensure the original light still shines — transformed, but unbroken.`
      }
    };

    const steps = STAGE_DEFS.map((def) => ({
      stage: def.key,
      confidence: round3(clamp(base * def.mult, 0.3, 0.99)),
      rule: def.rule === null ? iso.rule : def.rule,
      input: copy[def.key].input,
      output: copy[def.key].output,
      thread: copy[def.key].thread
    }));

    const conf = pipelineConfidence(steps);
    return { steps, confidence: conf };
  }

  function pipelineConfidence(steps) {
    const lg = steps.reduce((a, s) => a + Math.log(s.confidence), 0) / Math.max(steps.length, 1);
    return round3(clamp(Math.exp(lg), 0.3, 0.99));
  }

  // ────────────────────────────── resonance ──────────────────────────────
  function generateResonance(o) {
    const p = String(o.property || '').trim().replace(/[.\s]+$/, '');
    const srcL = DOM[o.fromDomain].latin;
    const dstL = DOM[o.toDomain].latin;
    const templates = [
      `${o.origin} and ${o.dest} are the same structure seen from two angles: ${p}.`,
      `What ${o.origin} proves in silence, ${o.dest} sings aloud — one structure, twice-born.`,
      `The glass bead turns: on one face ${o.origin}, on the other ${o.dest}. Both are one.`,
      `Through the lens of ${o.iso.title.replace(/\s+↔\s+/g, ' ↔ ').toLowerCase()}, ${o.origin} and ${o.dest} become a single figure.`,
      `${o.origin} enters the bead of ${srcL} and returns as ${o.dest} — the light unchanged, the glass new.`,
      `${o.dest} is ${o.origin} after crossing into ${dstL}: ${p}, carried across intact.`
    ];
    return templates[hashStr(o.iso.id + '|' + o.origin) % templates.length];
  }

  // ────────────────────────────── transformation ──────────────────────────────
  function executeRoute(route, originLabel, originText, property, forcedIsoId) {
    let label = originLabel;
    let text = originText || '';
    const hops = [];
    let forcedApplied = false;

    for (let i = 0; i < route.length; i++) {
      const edge = route[i];
      const pair = PAIR_BY_SLUG[edge.slug];
      const ranked = matchIsos(pair, label, property, text);
      let chosen = ranked[0];
      if (i === 0 && forcedIsoId) {
        const f = ranked.find((r) => r.iso.id === forcedIsoId);
        if (f) { chosen = f; forcedApplied = true; }
      }
      const outSide = getSide(chosen.iso, edge.to, pair);
      const inSide = getSide(chosen.iso, edge.from, pair);
      const pipeline = buildPipeline(pair, chosen.iso, edge.from, edge.to, label, property);

      hops.push({
        pairSlug: pair.slug,
        from: edge.from,
        to: edge.to,
        iso: chosen.iso,
        confidence: chosen.iso.confidence,
        matchScore: chosen.score,
        hits: chosen.hits,
        candidates: ranked.slice(0, 3),
        allCandidates: ranked,
        pipeline,
        originLabel: label,
        originText: text,
        srcSide: inSide,
        dstSide: outSide,
        destLabel: outSide.short,
        destText: outSide.text
      });
      label = outSide.short;
      text = outSide.text;
    }

    const last = hops[hops.length - 1];
    const first = hops[0];
    // overall attunement = geometric mean of each hop's six-stage pipeline confidence
    const confidence = round3(clamp(
      Math.exp(hops.reduce((a, h) => a + Math.log(h.pipeline.confidence), 0) / hops.length),
      0.3, 0.99
    ));
    const routeScore = hops.reduce((a, h) => a + h.matchScore + h.confidence * 4, 0);

    const resonance = generateResonance({
      origin: originLabel,
      dest: last.destLabel,
      iso: last.iso,
      property,
      fromDomain: first.from,
      toDomain: last.to
    });

    return {
      from: first.from,
      to: last.to,
      route: hops.map((h) => ({ from: h.from, to: h.to, slug: h.pairSlug })),
      hops,
      destDomain: last.to,
      destLabel: last.destLabel,
      destText: last.destText,
      originLabel,
      confidence,
      property,
      resonance,
      routeScore,
      forcedApplied,
      candidates: first.candidates
    };
  }

  /**
   * Run a transformation. Chooses the best shortest route when the domains are
   * not directly paired; returns null when unreachable.
   */
  function transform(opts) {
    const { originLabel, originText, fromDomain, toDomain, property, forcedIsoId } = opts;
    if (!originLabel || !fromDomain || !toDomain) throw new Error('transform: missing arguments');
    if (fromDomain === toDomain) throw new Error('transform: a move must cross a domain boundary');
    const routes = routesBetween(fromDomain, toDomain);
    if (!routes.length) return null;

    let best = null;
    for (const route of routes) {
      const res = executeRoute(route, originLabel, originText || '', property || '', forcedIsoId);
      if (forcedIsoId && best) {
        // keep the route where the chosen isomorphism actually exists
        if (best.forcedApplied && !res.forcedApplied) continue;
        if (!best.forcedApplied && res.forcedApplied) { best = res; continue; }
      }
      if (!best || res.routeScore > best.routeScore + 1e-9) best = res;
    }
    return best;
  }

  // ────────────────────────────── scoring ──────────────────────────────
  const WEIGHTS = { elegance: 0.30, fertility: 0.25, surprise: 0.25, recursion: 0.20 };

  const META_WORDS = ['self', 'recurs', 'fractal', 'loop', 'mirror', 'circle', 'cycle', 'return', 'spiral', 'echo', 'infin', 'reflect'];
  const RESO_WORDS = ['itself', 'returns', 'reflects', 'echoes', 'again', 'same'];

  /**
   * Score a committed move.
   * ctx: { seenDomains:Set, seenConcepts:Set, degree: {domain: n}, rankIndex? }
   * (seen sets describe the Game *before* this move is added)
   */
  function scoreMove(move, ctx) {
    const crossings = move.crossings;                 // number of domain boundaries crossed
    const degree = ctx.degree[move.toDomain] || 0;
    const firstInDomain = !ctx.seenDomains.has(move.toDomain);
    const newConcept = !ctx.seenConcepts.has(move.destLabel);

    const elegance = clamp(Math.round(2.5 + crossings * 1.5 + move.confidence * 3), 1, 10);
    const fertility = clamp(1 + degree + crossings + (firstInDomain ? 1 : 0) + (newConcept ? 1 : 0), 1, 10);
    const surprise = clamp(3 + crossings * 2 + (newConcept ? 1 : 0), 1, 10);

    let recursion = 5;
    const propL = (move.property || '').toLowerCase();
    const resL = (move.resonance || '').toLowerCase();
    const metaHit = META_WORDS.some((w) => propL.includes(w));
    const resoHit = RESO_WORDS.some((w) => resL.includes(w));
    if (metaHit) recursion += 3;
    if (resoHit) recursion += 2;
    if (!firstInDomain) recursion += 2;               // returning to a discipline is itself recursive
    recursion = clamp(recursion, 1, 10);

    const total = round2(
      elegance * WEIGHTS.elegance +
      fertility * WEIGHTS.fertility +
      surprise * WEIGHTS.surprise +
      recursion * WEIGHTS.recursion
    );

    const recNotes = [];
    if (metaHit) recNotes.push('self-referential property');
    if (resoHit) recNotes.push('resonance turns back on itself');
    if (!firstInDomain) recNotes.push('return to a discipline');
    if (!recNotes.length) recNotes.push('baseline');

    return {
      dimensions: { elegance, fertility, surprise, recursion },
      total,
      breakdown: {
        elegance: round2(elegance * WEIGHTS.elegance),
        fertility: round2(fertility * WEIGHTS.fertility),
        surprise: round2(surprise * WEIGHTS.surprise),
        recursion: round2(recursion * WEIGHTS.recursion)
      },
      notes: {
        elegance: (crossings === 1 ? 'direct crossing' : crossings + ' boundaries crossed') + ' · confidence ' + move.confidence.toFixed(2),
        fertility: 'opens ' + degree + ' direct pathways from ' + DOM[move.toDomain].latin + (firstInDomain ? ' · first visit' : ''),
        surprise: crossings + ' domain boundar' + (crossings === 1 ? 'y' : 'ies') + ' crossed' + (newConcept ? ' · new bead' : ''),
        recursion: recNotes.join(' · ')
      }
    };
  }

  // ────────────────────────────── ranks ──────────────────────────────
  const RANKS = [
    { name: 'Novice',        minMoves: 0,  minAvg: 0,   blurb: 'The first bead is in your hand.' },
    { name: 'Adept',         minMoves: 3,  minAvg: 6.5, blurb: 'Three moves, and the pattern begins to answer.' },
    { name: 'Scholar',       minMoves: 8,  minAvg: 7.0, blurb: 'Eight moves, each a clean refraction.' },
    { name: 'Magister Ludi', minMoves: 15, minAvg: 7.5, blurb: 'The Game plays through you.' }
  ];

  function promotion(state) {
    const next = RANKS[state.rankIndex + 1];
    if (!next) return null;
    const n = state.moves.length;
    const avg = n ? state.totalScore / n : 0;
    if (n >= next.minMoves && avg >= next.minAvg) {
      return { rankIndex: state.rankIndex + 1, name: next.name, blurb: next.blurb };
    }
    return null;
  }

  return {
    // metadata
    domains: CAT.domains,
    domainIds: DOMAIN_IDS,
    pairs: CAT.pairs,
    pairBySlug: PAIR_BY_SLUG,
    repertoire: CAT.repertoire,
    degree: DEGREE,
    ranks: RANKS,
    weights: WEIGHTS,
    // helpers
    hashStr, normalize, tokenize,
    pairFor,
    getSide,
    hopsBetween,
    routeDomains,
    routesBetween,
    // transformations
    matchIsos,
    pipelineConfidence,
    buildPipeline,
    generateResonance,
    transform,
    // game
    scoreMove,
    promotion
  };
});
