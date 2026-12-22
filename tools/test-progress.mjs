// Run with node tools/test-progress.mjs. No DOM or storage needed.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const CFA = require('../js/core.js');
for (const file of readdirSync(new URL('../data/', import.meta.url)).sort()) {
  if (file.endsWith('.js')) require('../data/' + file);
}
require('../js/progress.js');

const R = CFA.R(27), t = Date.UTC(2026, 11, 21);
const quiz = id => ({
  kind: 'module', mod: id, title: CFA.mods[id].t, qs: CFA.moduleQuiz(id, {}, R),
  i: 0, picks: [], fb: [], t0: t, exam: false, done: false
});
const legacy = quiz('qm1'), q = legacy.qs[0], pick = (q.a + 1) % 3;
const key = q.mod + '|' + q.c;
const blank = { v: 1, exam: '2027-02-22', theme: 'auto', m: {}, c: {}, day: {}, seen: {}, miss: [], custom: [] };
const progress = {
  ...blank,
  m: { qm1: { r: t, n: 1, best: 2 / 3, bestOf: [2, 3], last: t }, qm2: { r: t } },
  c: { [key]: { ok: 0, no: 1, streak: 0, t, open: true } },
  seen: { 'qm1.1': [1, t, 0] }, day: { '2026-12-21': [3, 2] },
  miss: [{ mod: q.mod, c: q.c, q: q.q, o: q.o, a: q.a, p: pick, t, e: q.e, src: q.src }],
  custom: [{ id: 'extra1', mod: 'qm1', c: q.c, q: 'Example?', a: 'A', w: ['B', 'C'], e: '' }]
};
const roundTrip = x => JSON.parse(JSON.stringify(x));
for (const valid of [blank, progress, { ...progress, saved: ['qm1:0'] }]) {
  assert.equal(CFA.validProgress(roundTrip(valid)), true);
}
for (const invalid of [
  null, [], { v: 1, m: {}, c: {} }, { ...blank, ['__proto__']: {} },
  ...[
    { v: 2 }, { theme: 'other' }, { exam: '2027-02-29' }, { m: { qm1: { n: 1 } } },
    { m: { constructor: {} } }, { c: { [key]: null } }, { c: { [key]: { ...progress.c[key], ok: -1 } } },
    { day: { '2026-12-21': [1, 2] } }, { seen: { test: [2] } }, { saved: [null] },
    { miss: [{ ...progress.miss[0], p: 3 }] }, { custom: {} },
    { custom: [{ ...progress.custom[0], w: ['A', 'B'] }] }
  ].map(fields => ({ ...progress, ...fields }))
]) assert.equal(CFA.validProgress(roundTrip(invalid)), false);

// An “I don't know” answer is marked idk and keeps a wrong choice in p, which earlier versions can still read.
assert.equal(CFA.validProgress(roundTrip({ ...progress, miss: [{ ...progress.miss[0], idk: 1 }] })), true);
for (const idk of [0, 2, true, '1', null]) {
  assert.equal(CFA.validProgress(roundTrip({ ...progress, miss: [{ ...progress.miss[0], idk }] })), false);
}

CFA.setCustom(progress.custom);
for (const id of CFA.order) assert.equal(CFA.validSession(roundTrip(quiz(id))), true, id);
const drill = { ...legacy, kind: 'drill', picks: [pick], fb: [{ ok: false, cleared: null, left: null }] };
const timed = { ...legacy, kind: 'mix', exam: true, limit: 8100, qs: CFA.mix(90, () => true, {}, R),
  picks: [null, 0], flags: [true, null, false], review: true, i: 89 };
for (const valid of [legacy, drill, timed, { ...timed, i: 90 }, { ...legacy, done: true, t1: t, i: legacy.qs.length }]) {
  assert.equal(CFA.validSession(roundTrip(valid)), true);
}
const wrong = i => (timed.qs[i].a + 1) % 3;
for (const valid of [
  { ...legacy, light: true }, { ...drill, idk: [true] }, { ...timed, idk: [false, false] },
  { ...timed, picks: [null, wrong(1), timed.qs[2].a], idk: [null, true, false] }
]) assert.equal(CFA.validSession(roundTrip(valid)), true);
for (const invalid of [
  { ...legacy, light: 'yes' }, { ...drill, picks: [q.a], idk: [true] }, { ...drill, picks: [], idk: [true] },
  { ...timed, idk: [1] }, { ...timed, picks: [null, wrong(1)], idk: [true, true] },
  { ...legacy, idk: Array(legacy.qs.length + 1).fill(false) }
]) assert.equal(CFA.validSession(roundTrip(invalid)), false);
for (const invalid of [
  null, {}, { ...legacy, mod: 'constructor' }, { ...legacy, i: legacy.qs.length },
  { ...timed, limit: 0 }, { ...timed, review: 'yes' }, { ...timed, flags: [1] },
  { ...timed, picks: [null, 3] }, { ...legacy, qs: [] }, { ...legacy, qs: [{ ...q, o: ['A'] }] },
  { ...drill, fb: [{ ok: true, cleared: 7 }] }
]) assert.equal(CFA.validSession(roundTrip(invalid)), false);

// Usernames: tidy what is typed, and accept only a list that cannot mix two people up.
assert.equal(CFA.userName('  Xavier   Chen \n'), 'Xavier Chen');
assert.equal(CFA.userName('   '), '');
assert.equal(CFA.userName(null), '');
assert.equal(CFA.userName('陈晓文'), '陈晓文');
assert.equal(Array.from(CFA.userName('😀'.repeat(40))).length, 24);
assert.equal(CFA.userName('a'.repeat(23) + ' b'), 'a'.repeat(23));
assert.ok(CFA.sameName('Mia', 'MIA') && !CFA.sameName('Mia', 'Mía'));
const people = [{ id: '1', name: 'Xavier' }, { id: '2', name: 'Mia' }];
assert.ok(CFA.validUsers(roundTrip(people)));
assert.ok(CFA.validUsers([]));
assert.ok(CFA.validUsers(Array.from({ length: CFA.maxUsers }, (_, i) => ({ id: String(i + 1), name: 'User ' + i }))));
for (const invalid of [
  null, {}, 'Xavier', [null], [{ id: 1, name: 'Xavier' }], [{ id: '0', name: 'Xavier' }], [{ id: '13', name: 'Xavier' }],
  [{ id: '01', name: 'Xavier' }], [{ id: '1' }], [{ id: '1', name: '' }], [{ id: '1', name: ' Xavier' }],
  [{ id: '1', name: 'x'.repeat(25) }], [{ id: '1', name: 'Xavier' }, { id: '1', name: 'Mia' }],
  [{ id: '1', name: 'Mia' }, { id: '2', name: 'mia' }], [['1', 'Xavier']],
  Array.from({ length: CFA.maxUsers + 1 }, (_, i) => ({ id: String(i % 12 + 1), name: 'User ' + i }))
]) assert.equal(CFA.validUsers(invalid), false);
console.log('Progress, session and username checks passed for all ' + CFA.order.length + ' chapters.');
