// Exercise the UI event handlers with in-memory storage and a controllable clock.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import CFA from '../js/core.js';

const data = new URL('../data/', import.meta.url);
for (const f of fs.readdirSync(data).filter(f => f.endsWith('.js')).sort()) await import(new URL(f, data));
await import('../js/progress.js');
const ui = fs.readFileSync(new URL('../js/ui.js', import.meta.url), 'utf8');
const engine = { ...CFA, R: (seed = 94) => CFA.R(seed) };
const storage = new Map(), handlers = {}, location = { hash: '#/practice' };
function read(key, validate) {
  const item = JSON.parse(storage.get('cfa27.' + key) || 'null');
  if (item !== null) assert.ok(validate(item), 'Invalid stored ' + key);
  return item;
}
const state = () => read('state', CFA.validProgress);
const set = () => read('session', CFA.validSession);
let now = Date.UTC(2026, 11, 21, 12), confirm = false;
class Clock extends Date {
  static now() { return now; }
  constructor(...args) { super(...(args.length ? args : [now])); }
}
const noop = () => {}, listen = (name, fn) => { handlers[name] = fn; };
const node = { classList: { toggle: noop, add: noop, remove: noop }, focus: noop, setAttribute: noop, removeAttribute: noop };
const app = { ...node, addEventListener: listen, querySelector: s => s.includes('.quiz') ? node : null };
const pform = { id: 'pform', scope: 'all', mode: 'exam', n: 10, querySelector: () => node };
const elements = { app, pform, scopehint: {}, practicehint: {}, timer: {}, pastein: {}, toast: node, days: {} };
const document = {
  body: node, documentElement: node, addEventListener: listen, querySelectorAll: () => [],
  getElementById: id => id === 'pform' && !app.innerHTML.includes('id="pform"') ? null : elements[id]
};
const reload = () => vm.runInNewContext(ui, {
  window: { CFA: engine, addEventListener: listen, scrollTo: noop }, document, location, navigator: {},
  Date: Clock, confirm: () => confirm, setTimeout: noop, clearTimeout: noop, clearInterval: noop,
  setInterval: fn => listen('tick', fn), FormData: class { constructor(form) { this.get = k => form[k]; } },
  localStorage: { getItem: k => storage.get(k) ?? null, removeItem: k => storage.delete(k), setItem: (k,v) => storage.set(k,v) }
});
const go = hash => { location.hash = hash; handlers.hashchange(); };
function action(act, data = {}) {
  const hash = location.hash;
  const target = act ? { closest: () => ({ ...node, dataset: { act, ...data } }) } : pform;
  handlers[act ? 'click' : 'submit']({ target, preventDefault: noop });
  if (hash !== location.hash) handlers.hashchange();
}
const answer = correct => action('pick', { i: (set().qs[set().i].a + (correct ? 0 : 1)) % 3 });
const startTimed = () => { go('#/practice'); action(); };

reload();
startTimed();
assert.equal(elements.timer.textContent, '15:00');
action('flag'); action('next'); answer(false); action('review');
reload();
assert.match(app.innerHTML, /1 answered · 9 unanswered · 1 flagged/);
action('jump', { i: 0 }); answer(false); answer(true); action('review'); action('submitset');
assert.ok(!set().done && !state(), 'Cancelled submission must preserve ungraded work');
confirm = true;
action('submitset');
assert.match(app.innerHTML, /1 correct · 1 incorrect · 8 unanswered/);
assert.equal(state().miss.length, 1);
assert.deepEqual(Object.values(state().day), [[2, 1]]);
const previous = set(), missed = previous.qs[1];
action('blanks');
assert.equal(set().qs.length, 8);
assert.ok(!set().exam);
// Revisit the same questions in a new timed set, this time leaving them all blank.
storage.set('cfa27.session', JSON.stringify({ ...previous, picks: [], done: false, review: true }));
reload(); action('submitset');
assert.doesNotMatch(app.innerHTML, /weak spots?<\/b> from this set/);
assert.equal(state().miss.length, 1);
go('#/mistakes'); action('drill');
const key = missed.mod + '|' + missed.c;
assert.ok(set().qs.every(q => q.mod === missed.mod && q.c === missed.c));
answer(true); reload(); answer(false);
assert.equal(state().c[key].streak, 1, 'A second pick must not change a graded answer');
action('next'); answer(true);
assert.equal(state().c[key].open, false);

startTimed();
answer(true); action('next');
now += set().limit * 1000 - 1; handlers.tick();
assert.equal(elements.timer.textContent, '0:01');
now++; answer(true);
assert.ok(set().done);
assert.match(app.innerHTML, /1 correct · 0 incorrect · 9 unanswered/);
const graded = state();
reload(); assert.deepEqual(state(), graded);
startTimed(); action('leave'); now += 3600000; handlers.visibilitychange();
assert.equal(set().t1 - set().t0, 900000);
assert.deepEqual(state(), graded);

go('#/m/qm1'); action('saveformula', { id: 'qm1:0' }); action('quiz', { id: 'qm1' });
const chapter = set();
confirm = false; startTimed();
assert.deepEqual(set(), chapter, 'Declining replacement keeps the active chapter');
go('#/q');
for (const q of chapter.qs) { action('pick', { i: q.a }); action('next'); }
reload();
assert.equal(state().m.qm1.best, 1);
assert.deepEqual(state().saved, ['qm1:0']);
const backup = state();
go('#/settings');
confirm = true;
elements.pastein.value = JSON.stringify({ ...backup, custom: [null] }); action('pasteprogress');
assert.deepEqual(state(), backup);
elements.pastein.value = JSON.stringify({ ...backup, saved: [] }); action('pasteprogress');
assert.deepEqual(state().saved, []);
assert.equal(set(), null);

// A light exercise: ten concept questions without calculations or a timer.
go('#/'); action('light');
assert.equal(location.hash, '#/q');
assert.equal(set().title, 'Light exercise');
assert.ok(set().light && !set().exam && set().qs.length === 10 && set().qs.every(q => q.src !== 'gen'));
go('#/practice');
assert.match(app.innerHTML, /Resume light exercise/);
go('#/q');
// “I don't know” shows the answer and files the question without a guess.
const earlier = state().miss.length, unknown = set().qs[0];
const reveals = () => (app.innerHTML.match(/Reveal detailed explanation/g) || []).length;
assert.equal(reveals(), 0, 'Nothing is revealed before the question is answered');
action('idk');
assert.match(app.innerHTML, /The answer is [ABC]\./);
// The detailed explanation is offered once the answer is shown, and stays closed until asked for.
assert.equal(reveals(), 1);
assert.match(app.innerHTML, /<details class="detail"><summary>/);
assert.match(app.innerHTML, /<h3>The concept: /);
assert.match(app.innerHTML, new RegExp('href="#/m/' + unknown.mod + '">Open the full lesson'));
// Opening it from the keyboard must not move on to the next question.
document.activeElement = { tagName: 'SUMMARY' };
handlers.keydown({ key: 'Enter' });
assert.equal(set().i, 0);
assert.doesNotMatch(app.innerHTML, /Not quite/);
assert.equal(state().miss.length, earlier + 1);
assert.equal(state().miss[0].idk, 1);
assert.equal(state().miss[0].q, unknown.q);
assert.notEqual(state().miss[0].p, unknown.a);
assert.equal(state().c[unknown.mod + '|' + unknown.c].open, true);
assert.deepEqual(set().idk, [true]);
action('idk'); answer(true);
assert.equal(state().miss.length, earlier + 1, 'A graded answer cannot be changed');
action('next'); answer(false); action('next');
handlers.keydown({ key: 'D' });
assert.deepEqual(set().idk, [true, false, true]);
for (let i = 3; i < 10; i++) { action('next'); answer(true); }
action('next');
assert.match(app.innerHTML, /7 correct · 1 incorrect · 2 “I don’t know”/);
assert.match(app.innerHTML, /Another light exercise/);
assert.equal(reveals(), 10, 'Every reviewed question has a detailed explanation');
assert.doesNotMatch(app.innerHTML, /Open the full lesson/);
assert.equal(state().miss.filter(x => x.idk).length, 2);
go('#/mistakes');
assert.match(app.innerHTML, /You answered “I don’t know”\./);
assert.ok(reveals() >= 2, 'Mistakes in the notebook have a detailed explanation');

// In a timed set the mark can be replaced by an answer. Only marks left at submission are filed.
startTimed();
action('idk'); action('next'); action('idk');
assert.deepEqual(set().idk, [true, true]);
assert.equal(reveals(), 0, 'A timed set explains nothing until it is submitted');
assert.equal(state().miss.length, earlier + 3, 'Nothing is filed before a timed set is submitted');
action('prev'); answer(true);
assert.deepEqual(set().idk, [false, true]);
action('review');
assert.match(app.innerHTML, /1 answered · 8 unanswered · 0 flagged · 1 “I don’t know”/);
action('submitset');
assert.match(app.innerHTML, /1 correct · 0 incorrect · 1 “I don’t know” · 8 unanswered/);
assert.equal(reveals(), 10);
assert.equal(state().miss.length, earlier + 4);
assert.equal(state().miss[0].idk, 1);
console.log('Study flow checks passed for timed review, retries, expiry, saved progress, imports, light sets, “I don’t know” and detailed explanations.');
