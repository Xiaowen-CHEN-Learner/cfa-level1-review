// Checks every lesson, question, statement pool and generator in data/.
//   node tools/validate.mjs            summary + errors
//   node tools/validate.mjs --sample qm    also print one draw from each generator in topic "qm"
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = vm.createContext({ console, Math, JSON, Set, Object, Array, String, Number, parseFloat, isFinite });
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js');
const files = fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js')).sort();
files.forEach(f => run('data/' + f));
const CFA = vm.runInContext('CFA', ctx);

const args = process.argv.slice(2), sample = args.includes('--sample') ? (args[args.indexOf('--sample') + 1] || 'all') : null;
const errs = [], warns = [];
const err = (m, s) => errs.push(m.id + ' ' + s), warn = (m, s) => warns.push(m.id + ' ' + s);
// a stray JavaScript `undefined` or `NaN` in generated text means a broken template
const junk = s => /undefined|NaN|Infinity|\[object/.test(String(s).replace(/undefined or negative/g, ''));
const bad = s => typeof s !== 'string' || !s.trim() || junk(s);
let nq = 0, npool = 0, ncombo = 0, ngen = 0, nex = 0;

for (const t of CFA.topics) {
  if (!t.id || !t.name || !t.short || !Array.isArray(t.w)) errs.push('topic ' + t.id + ' is missing fields');
  for (const m of t.mods) {
    if (bad(m.t) || bad(m.gist)) err(m, 'missing title or gist');
    if (!Array.isArray(m.pts) || m.pts.length < 3 || m.pts.some(bad)) err(m, 'needs at least 3 key ideas');
    (m.f || []).forEach(x => { if (!Array.isArray(x) || x.length !== 2 || x.some(bad)) err(m, 'bad formula row'); });
    if (m.ex) { nex++; if (m.ex.length < 3 || m.ex.some(bad)) err(m, 'bad worked example'); }
    (m.trap || []).forEach(x => { if (bad(x)) err(m, 'bad trap'); });
    if (m.tag && !['new', 'changed'].includes(m.tag)) err(m, 'unknown tag ' + m.tag);
    const fresh = new Set(m.st.map(p => p.c).concat(m.gen.map(g => g.c)));
    m.qs.forEach(q => {
      nq++;
      if ([q.c, q.q, q.a, q.w[0], q.w[1], q.e].some(bad)) err(m, 'question ' + q.id + ' has an empty field');
      if (new Set([q.a, q.w[0], q.w[1]]).size !== 3) err(m, 'question ' + q.id + ' has duplicate options');
      // the detailed explanation says why each wrong answer is wrong
      if (!Array.isArray(q.no) || q.no.length !== 2 || q.no.some(bad)) err(m, 'question ' + q.id + ' needs a reason for each of its two wrong answers');
      else if (q.no[0] === q.no[1] || q.no.includes(q.e)) err(m, 'question ' + q.id + ' repeats a reason');
      if (!fresh.has(q.c)) warn(m, `concept "${q.c}" has no pool or generator of its own (may repeat a written question)`);
    });
    m.st.forEach((p, i) => {
      npool++; ncombo += CFA._.poolCombos(p).length;
      if (bad(p.c) || p.T.length < 2 || p.F.length < 2) err(m, 'pool ' + i + ' needs 2+ true and 2+ false statements');
      if (p.T.some(bad) || p.F.some(f => !Array.isArray(f) || f.length !== 2 || f.some(bad))) err(m, 'pool ' + i + ' has a bad statement');
      const all = p.T.concat(p.F.map(f => f[0]));
      if (new Set(all).size !== all.length) err(m, 'pool ' + i + ' repeats a statement');
    });
    m.gen.forEach((g, i) => {
      ngen++;
      let fail = 0, firsts = new Set();
      for (let s = 1; s <= 300; s++) {
        let x;
        try { x = CFA._.fromGen(m, i, CFA.R(s * 7919 + i)); } catch (e) { err(m, `generator ${i} (${g.c}) threw: ${e.message}`); break; }
        if (!x) { fail++; continue; }
        const txt = x.q + '|' + x.o.join('|') + '|' + (Array.isArray(x.e) ? x.e.join('|') : x.e);
        if (x.o.length !== 3 || new Set(x.o).size !== 3 || x.a < 0 || x.a > 2 || junk(txt) || bad(x.q)) { err(m, `generator ${i} (${g.c}) produced a bad question: ${txt.slice(0, 160)}`); break; }
        firsts.add(x.q);
      }
      if (fail > 30) err(m, `generator ${i} (${g.c}) failed to produce a question ${fail}/300 times`);
      if (firsts.size < 10) warn(m, `generator ${i} (${g.c}) has little variety: ${firsts.size} distinct stems in 300 draws`);
      if (sample && (sample === 'all' || sample === t.id || sample === m.id)) {
        const x = CFA._.fromGen(m, i, CFA.R(args.includes('--seed') ? +args[args.indexOf('--seed') + 1] : 42 + i));
        console.log(`\n[${m.id} gen ${i}] ${g.c}\n${x.q}\n` + x.o.map((o, k) => (k === x.a ? ' * ' : '   ') + o).join('\n') + '\n  ' + (Array.isArray(x.e) ? x.e.join('\n  ') : x.e));
      }
    });
    if (m.qs.length + m.st.length + m.gen.length < 3) warn(m, 'has fewer than 3 question sources');
  }
}

// the detailed explanation must find something in the lesson for every kind of question
let ndetail = 0;
for (const id of CFA.order) {
  for (const q of CFA.moduleQuiz(id, {}, CFA.R(5))) {
    const d = CFA.detail(q), m = CFA.mods[id]; ndetail++;
    if (!d || d.mod !== id || bad(d.gist)) { err(m, 'no detailed explanation for "' + q.q.slice(0, 60) + '"'); continue; }
    if (!d.ideas.length && !d.formulas.length && !d.traps.length && !d.example) err(m, 'detailed explanation of "' + q.c + '" shows nothing from the lesson');
    if (q.src === 'q' && d.others.length !== 2) err(m, 'detailed explanation of ' + q.key + ' lists ' + d.others.length + ' wrong answers');
    if (d.others.some(x => x.i === q.a || q.o[x.i] !== x.t || bad(x.why))) err(m, 'detailed explanation of ' + q.key + ' mislabels a choice');
    if (d.ideas.some(x => !m.pts.includes(x)) || d.formulas.some(x => !m.f.includes(x)) || d.traps.some(x => !m.trap.includes(x))) err(m, 'detailed explanation of "' + q.c + '" quotes another lesson');
  }
}

// the session builders must always return usable questions
const R = CFA.R(7);
for (const id of CFA.order) {
  const quiz = CFA.moduleQuiz(id, {}, R);
  if (quiz.length < 3) errs.push(id + ' chapter quiz has only ' + quiz.length + ' questions');
  const m = CFA.mods[id], c = (m.qs[0] || m.st[0] || m.gen[0] || {}).c;
  if (c && !CFA.fresh(id, c, {}, R, {})) errs.push(id + ' cannot produce a fresh question for "' + c + '"');
}
const mix = CFA.mix(90, () => true, {}, R);
if (CFA.order.length >= 20 && mix.length !== 90) errs.push('mixed set returned ' + mix.length + ' of 90');

console.log(`\n${CFA.topics.length} topics, ${CFA.order.length} modules, ${nex} worked examples`);
console.log(`${nq} written questions, ${npool} statement pools (${ncombo} combinations), ${ngen} numeric generators`);
console.log(`${ndetail} detailed explanations checked`);
CFA.topics.forEach(t => console.log(`  ${t.id.padEnd(4)} ${String(t.mods.length).padStart(2)} modules  ${t.name}`));
if (warns.length && args.includes('--warn')) console.log('\nNotes:\n  ' + warns.join('\n  '));
else if (warns.length) console.log(`\n${warns.length} notes (run with --warn to list)`);
if (errs.length) { console.log('\nERRORS:\n  ' + errs.join('\n  ')); process.exit(1); }
console.log('\nAll checks passed.');
