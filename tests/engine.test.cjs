'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const CAT = require('../js/catalog.js');
const E = require('../js/engine.js');

test('catalog: 19 pairs × 15 isomorphisms = 285', () => {
  assert.equal(CAT.pairs.length, 19);
  assert.equal(CAT.stats.isomorphisms, 285);
  let total = 0;
  for (const p of CAT.pairs) {
    assert.equal(p.isos.length, 15, p.slug);
    total += p.isos.length;
  }
  assert.equal(total, 285);
});

test('catalog: every isomorphism is complete', () => {
  for (const p of CAT.pairs) {
    for (const iso of p.isos) {
      assert.ok(iso.id && iso.title, p.slug + ' id/title');
      assert.ok(iso.a && iso.b, p.slug + ' sides');
      assert.ok(iso.aShort && iso.bShort, p.slug + ' short labels');
      assert.ok(iso.rule.length > 20, p.slug + ' rule');
      assert.ok(iso.confidence >= 0.7 && iso.confidence <= 0.99, p.slug + ' confidence');
    }
  }
});

test('catalog: nine domains, each with a repertoire and all connected', () => {
  assert.equal(CAT.domains.length, 9);
  for (const d of CAT.domains) {
    assert.ok(CAT.repertoire[d.id].length >= 10, d.id + ' repertoire');
  }
  for (const a of E.domainIds) {
    for (const b of E.domainIds) {
      if (a === b) continue;
      const h = E.hopsBetween(a, b);
      assert.ok(h >= 1 && h <= 3, `${a}→${b} should be 1..3 hops, got ${h}`);
    }
  }
});

test('catalog: every short label round-trips to a concept', () => {
  for (const p of CAT.pairs) {
    for (const iso of p.isos) {
      assert.equal(E.getSide(iso, p.a, p).short, iso.aShort);
      assert.equal(E.getSide(iso, p.b, p).short, iso.bShort);
    }
  }
});

test('matching: Canon per tonos → recursive function', () => {
  const pair = E.pairFor('musica', 'mathematica');
  const ranked = E.matchIsos(pair, "Bach's Canon per tonos", 'recursive self-reference returning transformed');
  assert.equal(ranked[0].iso.id, 'recursive_function__canon_per_tonos');
  assert.ok(ranked[0].score > ranked[1].score);
  assert.ok(ranked[0].score > 10);
});

test('matching: is deterministic and ranks by score', () => {
  const pair = E.pairFor('natura', 'medicina');
  const a = E.matchIsos(pair, 'Immune system', 'self/non-self recognition and memory');
  const b = E.matchIsos(pair, 'Immune system', 'self/non-self recognition and memory');
  assert.deepEqual(a.map(x => x.iso.id), b.map(x => x.iso.id));
  for (let i = 1; i < a.length; i++) assert.ok(a[i - 1].score >= a[i].score);
});

test('transform: direct music → math yields the recursive isomorphism and six stages', () => {
  const r = E.transform({
    originLabel: "Bach's Canon per tonos",
    fromDomain: 'musica',
    toDomain: 'mathematica',
    property: 'recursive self-reference returning transformed'
  });
  assert.equal(r.hops.length, 1);
  assert.equal(r.from, 'musica');
  assert.equal(r.to, 'mathematica');
  assert.equal(r.hops[0].iso.id, 'recursive_function__canon_per_tonos');
  assert.match(r.destLabel, /Recursive function/i);
  assert.ok(r.confidence > 0.85 && r.confidence <= 0.99);
  const steps = r.hops[0].pipeline.steps;
  assert.deepEqual(steps.map(s => s.stage), ['PARSE', 'TAG', 'MAP', 'PROJECT', 'COMPOSE', 'VERIFY']);
  for (const s of steps) {
    assert.ok(s.rule.length > 5);
    assert.ok(s.thread.length > 20);
    assert.ok(s.input.length > 0 && s.output.length > 0);
    assert.ok(s.confidence > 0 && s.confidence <= 1);
  }
  assert.equal(r.hops[0].pipeline.steps[2].rule, r.hops[0].iso.rule);
});

test('transform: confidence equals geometric mean of stage confidences', () => {
  const r = E.transform({
    originLabel: 'Möbius strip', fromDomain: 'mathematica', toDomain: 'musica',
    property: 'a surface that returns to itself transformed'
  });
  const steps = r.hops[0].pipeline.steps;
  const geo = Math.exp(steps.reduce((a, s) => a + Math.log(s.confidence), 0) / steps.length);
  assert.ok(Math.abs(r.hops[0].pipeline.confidence - geo) < 0.002);
  assert.ok(Math.abs(r.confidence - r.hops[0].pipeline.confidence) < 0.002);
});

test('transform: is reversible in direction', () => {
  const forward = E.transform({ originLabel: 'Overtone series', fromDomain: 'musica', toDomain: 'mathematica', property: 'harmonic decomposition into integer multiples' });
  const back = E.transform({ originLabel: forward.destLabel, fromDomain: 'mathematica', toDomain: 'musica', property: 'harmonic decomposition into integer multiples' });
  assert.equal(forward.hops[0].iso.id, back.hops[0].iso.id);
  assert.equal(back.destLabel, 'Overtone series');
});

test('transform: multi-hop route Musica → Medicina (2 hops) with a pipeline per hop', () => {
  const r = E.transform({ originLabel: 'Sonata form', fromDomain: 'musica', toDomain: 'medicina', property: 'a cycle that returns altered' });
  assert.equal(r.hops.length, 2);
  assert.equal(r.route.length, 2);
  assert.equal(r.to, 'medicina');
  for (const h of r.hops) {
    assert.equal(h.pipeline.steps.length, 6);
    assert.ok(h.destLabel && h.destText);
  }
  const geo = Math.exp(r.hops.reduce((a, h) => a + Math.log(h.pipeline.confidence), 0) / 2);
  assert.ok(Math.abs(r.confidence - geo) < 0.002);
});

test('transform: forced isomorphism is honoured on a multi-hop route', () => {
  const base = E.transform({ originLabel: 'Sonata form', fromDomain: 'musica', toDomain: 'medicina', property: 'a cycle that returns altered' });
  const alt = base.candidates.find(c => c.iso.id !== base.hops[0].iso.id);
  assert.ok(alt);
  const forced = E.transform({ originLabel: 'Sonata form', fromDomain: 'musica', toDomain: 'medicina', property: 'a cycle that returns altered', forcedIsoId: alt.iso.id });
  assert.equal(forced.hops[0].iso.id, alt.iso.id);
  assert.equal(forced.forcedApplied, true);
  assert.equal(forced.route[0].slug, base.route[0].slug);
});

test('transform: same-domain moves are refused', () => {
  assert.throws(() => E.transform({ originLabel: 'x', fromDomain: 'musica', toDomain: 'musica', property: 'anything at all' }));
});

test('resonance: names both concepts and carries the property or a metaphor', () => {
  const r = E.transform({ originLabel: 'Knot theory', fromDomain: 'mathematica', toDomain: 'lingua', property: 'structure tied by crossings that cannot be untied' });
  assert.ok(r.resonance.includes('Knot theory'));
  assert.ok(r.resonance.includes(r.destLabel));
  assert.ok(r.resonance.length > 40);
});

test('scoring: weights sum to 1 and the total matches the breakdown', () => {
  const w = E.weights;
  assert.ok(Math.abs(w.elegance + w.fertility + w.surprise + w.recursion - 1) < 1e-9);
  const sc = E.scoreMove(
    { crossings: 1, confidence: 0.95, toDomain: 'mathematica', destLabel: 'Recursive function f(n)', property: 'recursive self-reference', resonance: 'It returns to itself, transformed.' },
    { degree: E.degree, seenDomains: new Set(['musica']), seenConcepts: new Set(["Bach's Canon per tonos"]) }
  );
  const b = sc.breakdown;
  assert.ok(Math.abs(sc.total - (b.elegance + b.fertility + b.surprise + b.recursion)) < 0.011);
  for (const k of ['elegance', 'fertility', 'surprise', 'recursion']) {
    assert.ok(sc.dimensions[k] >= 1 && sc.dimensions[k] <= 10, k);
    assert.ok(sc.notes[k].length > 0);
  }
  assert.ok(sc.total >= 1 && sc.total <= 10);
});

test('scoring: recursion rises with meta-language and with returning to a discipline', () => {
  const base = { crossings: 1, confidence: 0.9, toDomain: 'mathematica', destLabel: 'X', property: 'plain property here', resonance: 'A plain sentence about the crossing.' };
  const ctxFresh = { degree: E.degree, seenDomains: new Set(['musica']), seenConcepts: new Set(['Y']) };
  const ctxReturn = { degree: E.degree, seenDomains: new Set(['musica', 'mathematica']), seenConcepts: new Set(['Y']) };
  const low = E.scoreMove(base, ctxFresh).dimensions.recursion;
  const mid = E.scoreMove(base, ctxReturn).dimensions.recursion;
  const high = E.scoreMove(Object.assign({}, base, { property: 'recursive self-reference returning transformed', resonance: 'It returns to itself.' }), ctxReturn).dimensions.recursion;
  assert.ok(mid > low);
  assert.ok(high > mid);
  assert.equal(high, 10);
});

test('scoring: distant crossings surprise and elegance stay bounded', () => {
  const sc = E.scoreMove(
    { crossings: 3, confidence: 0.99, toDomain: 'coda', destLabel: 'Z', property: 'fractal recursion', resonance: 'It echoes itself again.' },
    { degree: E.degree, seenDomains: new Set(['musica', 'natura', 'medicina']), seenConcepts: new Set(['Q']) }
  );
  assert.equal(sc.dimensions.surprise, 10);
  assert.equal(sc.dimensions.elegance, 10);
  assert.ok(sc.total <= 10);
});

test('ranks: promotion requires both moves and average', () => {
  const s = (n, avg, idx) => ({ moves: new Array(n), totalScore: n * avg, rankIndex: idx });
  assert.equal(E.promotion(s(2, 9, 0)), null);
  assert.equal(E.promotion(s(3, 5.0, 0)), null);
  const p = E.promotion(s(3, 6.5, 0));
  assert.equal(p.name, 'Adept');
  assert.equal(p.rankIndex, 1);
  assert.equal(E.promotion(s(7, 9, 1)), null);
  assert.equal(E.promotion(s(8, 7.0, 1)).name, 'Scholar');
  assert.equal(E.promotion(s(15, 7.5, 2)).name, 'Magister Ludi');
  assert.equal(E.promotion(s(50, 10, 3)), null); // already at the top
});

test('every pair transforms cleanly with a neutral property', () => {
  for (const p of CAT.pairs) {
    const iso = p.isos[0];
    const r = E.transform({ originLabel: iso.aShort, originText: iso.a, fromDomain: p.a, toDomain: p.b, property: 'a shared structure beneath the surface' });
    assert.ok(r, p.slug + ' returned a result');
    assert.equal(r.destDomain, p.b);
    assert.ok(r.hops[0].pipeline.steps.length === 6);
    assert.ok(r.resonance.length > 30);
  }
});

test('catalog: all 285 isomorphism ids are unique', () => {
  const ids = new Set();
  for (const p of CAT.pairs) for (const iso of p.isos) ids.add(iso.id);
  assert.equal(ids.size, 285);
});

test('new moves: matching reaches the added isomorphisms', () => {
  const cases = [
    ['mathematica', 'coda', 'Halting problem', 'no algorithm can decide whether a program halts', 'halting_problem__undecidability'],
    ['musica', 'mathematica', 'Euclidean rhythms', 'distributing onsets by greatest common divisor', 'euclidean_algorithm__euclidean_rhythm'],
    ['natura', 'musica', 'Firefly synchrony', 'coupled oscillators locking in phase', 'firefly_synchrony__phase_locking'],
    ['medicina', 'natura', 'Antibiotic resistance', 'natural selection under drug pressure', 'antibiotic_resistance__natural_selection'],
    ['coda', 'historia', 'Fork', 'a schism in the community', 'fork__schism']
  ];
  for (const [from, to, concept, prop, expected] of cases) {
    const pair = E.pairFor(from, to);
    const ranked = E.matchIsos(pair, concept, prop);
    assert.equal(ranked[0].iso.id, expected, `${from}→${to}: ${concept}`);
  }
});

test('new moves: a new isomorphism runs the full pipeline end to end', () => {
  const r = E.transform({
    originLabel: 'Halting problem',
    fromDomain: 'mathematica',
    toDomain: 'coda',
    property: 'no algorithm can decide whether a program halts'
  });
  assert.equal(r.hops[0].iso.id, 'halting_problem__undecidability');
  assert.equal(r.destLabel, 'Undecidability in practice');
  assert.equal(r.hops[0].pipeline.steps.length, 6);
  assert.ok(r.confidence > 0.8 && r.confidence <= 0.99);
  assert.ok(r.resonance.includes('Halting problem'));
});

test('new moves: every pathway exposes the full fifteen in its codex', () => {
  for (const p of CAT.pairs) {
    assert.equal(p.isos.length, 15, p.slug);
    const confidences = p.isos.map((i) => i.confidence);
    assert.ok(confidences.every((c) => c >= 0.85 && c <= 0.99), p.slug + ' confidences');
  }
});
