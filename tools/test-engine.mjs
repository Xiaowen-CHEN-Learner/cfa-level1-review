// Regression checks for the mistake notebook and mixed practice. Run with Node.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import CFA from '../js/core.js';

const data = new URL('../data/', import.meta.url);
for (const file of fs.readdirSync(data).filter(f => f.endsWith('.js')).sort()) {
  await import(new URL(file, data));
}

const signature = q => JSON.stringify([q.q, q.o.slice().sort()]);
function drill(id, concept, seen = {}) {
  const used = {}, qs = [], rng = CFA.R(73);
  for (let i = 0; i < 3; i++) {
    const q = CFA.fresh(id, concept, seen, rng, used);
    if (!q) break;
    assert.equal(q.mod, id);
    assert.equal(q.c, concept);
    assert.equal(!!q.repeat, !!seen[q.key]);
    used[q.key] = (used[q.key] || 0) + 1;
    qs.push(q);
  }
  assert.equal(new Set(qs.map(signature)).size, qs.length);
  return qs;
}

let concepts = 0;
for (const m of Object.values(CFA.mods)) {
  const seen = Object.fromEntries(m.qs.map(q => [q.id, true]));
  for (const c of new Set([...m.qs, ...m.st, ...m.gen].map(q => q.c))) {
    assert.ok(drill(m.id, c, seen).length, m.id + ' ' + c);
    concepts++;
  }
}
assert.deepEqual(drill('qm1', 'No matching concept'), []);

function mix(n, allow, seed = 45) {
  const qs = CFA.mix(n, allow, {}, CFA.R(seed));
  assert.equal(new Set(qs.map(q => q.key)).size, qs.length);
  assert.equal(new Set(qs.map(signature)).size, qs.length);
  assert.ok(qs.every(q => allow(CFA.mods[q.mod])));
  return qs;
}

const all = () => true;
const weight = t => t.w[0] + t.w[1];
const total = CFA.topics.reduce((sum, t) => sum + weight(t), 0);
for (const n of [10, 30, 90]) {
  const qs = mix(n, all);
  assert.equal(qs.length, n);
  assert.deepEqual(qs, mix(n, all));
  for (const t of CFA.topics) {
    const mine = qs.filter(q => CFA.mods[q.mod].topic === t);
    assert.ok(Math.abs(mine.length - n * weight(t) / total) < 1);
    assert.equal(new Set(mine.map(q => q.mod)).size, Math.min(t.mods.length, mine.length));
  }
}
assert.equal(mix(90, () => false).length, 0);
const first = CFA.mods.qm1;
const capacity = first.qs.length + first.gen.length + first.st.reduce((n, p) => n + CFA._.poolCombos(p).length, 0);
assert.equal(mix(90, m => m === first).length, capacity);
const redistributed = mix(90, m => m === first || m.topic.id === 'ec');
assert.equal(redistributed.length, 90);
assert.equal(redistributed.filter(q => q.mod === first.id).length, capacity);
const chapter = mix(10, m => m === first);
assert.equal(chapter.filter(q => q.src !== 'st').length, first.qs.length + first.gen.length);

// A light set keeps the exam weighting and leaves the calculation generators out.
for (const seed of [45, 46, 47]) {
  const light = CFA.mix(10, all, {}, CFA.R(seed), { light: true });
  assert.equal(light.length, 10);
  assert.ok(light.every(q => q.src !== 'gen' && !q.o.every(o => CFA._.numVal(o) !== null)));
  assert.equal(new Set(light.map(signature)).size, 10);
  assert.equal(new Set(light.map(q => CFA.mods[q.mod].topic)).size, 10);
}
assert.ok(mix(30, all).some(q => q.src === 'gen'));
assert.equal(CFA.mix(90, m => m === first, {}, CFA.R(45), { light: true }).length, capacity - first.gen.length);
// Written questions with three figures as choices need arithmetic, so a light set skips them too.
const index = CFA.mods.qm3, sums = index.qs.filter(q => [q.a, ...q.w].every(x => CFA._.numVal(x) !== null));
assert.equal(sums.length, 1);
const lightIndex = CFA.mix(90, m => m === index, {}, CFA.R(45), { light: true });
assert.ok(lightIndex.length && lightIndex.every(q => q.key !== sums[0].id));
assert.ok(mix(90, m => m === index).some(q => q.key === sums[0].id));

// The detailed explanation says why each wrong choice of a written question is wrong, whatever order
// the choices were drawn in, and quotes only the question's own chapter.
for (const m of Object.values(CFA.mods)) {
  for (const src of m.qs) {
    assert.equal(src.no?.length, 2, src.id);
    for (const seed of [1, 2, 3]) {
      const q = CFA._.fromQ(src, CFA.R(seed)), d = CFA.detail(q);
      assert.equal(d.mod, m.id);
      assert.deepEqual(d.others.map(x => x.i), [0, 1, 2].filter(i => i !== q.a));
      for (const x of d.others) {
        assert.equal(x.t, q.o[x.i]);
        assert.equal(x.why, src.no[src.w.indexOf(x.t)]);
      }
    }
  }
  for (const q of CFA.moduleQuiz(m.id, {}, CFA.R(9))) {
    const d = CFA.detail(q);
    assert.equal(d.gist, m.gist);
    assert.ok(d.ideas.length + d.formulas.length + d.traps.length + (d.example ? 1 : 0) > 0, m.id + ' ' + q.c);
    assert.ok(d.ideas.length <= 3 && d.formulas.length <= 3 && d.traps.length <= 2);
    assert.ok(d.ideas.every(x => m.pts.includes(x)) && d.formulas.every(x => m.f.includes(x)) && d.traps.every(x => m.trap.includes(x)));
    if (q.src !== 'q') assert.deepEqual(d.others, []);
    if (d.example) { assert.equal(q.src, 'gen'); assert.equal(d.example, m.ex); }
    // a mistake kept in the notebook is a plain copy of the question and gets the same explanation
    assert.deepEqual(CFA.detail(JSON.parse(JSON.stringify(q))), d);
  }
}
// A question whose chapter is unknown has no detailed explanation, and an imported one has no reasons.
assert.equal(CFA.detail({ mod: 'zz9', c: 'x', q: 'x', o: ['a', 'b', 'c'], a: 0, e: '' }), null);
assert.equal(CFA.detail(null), null);

// A written-only concept can be retried without awarding credit for a different concept.
const item = { mod: first.id, c: 'Extra', q: 'Which one?', a: 'A', w: ['B', 'C'], e: 'A' };
CFA.setCustom([{ ...item, id: 'one' }, { ...item, id: 'two', q: 'Another one?' }]);
const retries = drill(first.id, item.c, { 'ai.one': true });
assert.deepEqual(retries.map(q => q.key), ['ai.two', 'ai.one']);
assert.equal(retries[1].repeat, true);
const imported = CFA.detail(retries[0]);
assert.equal(imported.mod, first.id);
assert.deepEqual(imported.others, []);
assert.ok(imported.ideas.length > 0);

// A generator with no variety should stop after its first draw.
first.gen.push({ c: 'Constant', f: () => item });
assert.equal(drill(first.id, 'Constant').length, 1);
console.log('Practice engine checks passed for ' + concepts + ' concepts, weighted sets, light sets, narrow scopes, retries and detailed explanations.');
