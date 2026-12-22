/* CFA Level I review — screens, saved progress and the mistake notebook */
(function () {
  'use strict';
  const CFA = window.CFA, R = CFA.R();
  const CLEAR = 2;
  const app = document.getElementById('app');
  // Avoid overwriting saved progress if the browser has a partial update.
  if (!CFA || !CFA.validProgress || !CFA.validUsers || !CFA.detail || CFA.topics.length !== 10) {
    app.innerHTML = '<p>The study files did not finish loading. Reconnect and refresh to retry. Your progress is unchanged.</p>';
    return;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* light markup used in the content files: **bold**, ==highlight==, _{sub}, ^{sup} */
  const mk = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const pct = x => Math.round(x * 100) + '%';

  /* ---------- who is studying (this browser only) ----------
     Each username has its own study record and its own unfinished set. The first one keeps the keys the app
     has always used, so progress saved before usernames existed carries over to it without being copied. */
  const UKEY = 'cfa27.users', CKEY = 'cfa27.user';
  const keyFor = (what, id) => 'cfa27.' + what + (id === '1' ? '' : '.' + id);
  const stored = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const progressOf = id => { const x = stored(keyFor('state', id)); return CFA.validProgress(x) ? x : null; };
  const nameTaken = (name, list, but) => list.some(u => u !== but && CFA.sameName(u.name, name));
  let users = (() => {
    const kept = stored(UKEY), list = CFA.validUsers(kept) ? kept : [];
    /* a study record whose owner is missing from the list gets a placeholder name: it is never left out of reach */
    for (let i = 2; i <= CFA.maxUsers; i++) {
      const id = String(i);
      if (list.some(u => u.id === id) || !progressOf(id)) continue;
      let name = 'User ' + id; while (nameTaken(name, list)) name += '′';
      list.push({ id, name });
    }
    return list;
  })();
  let user = null;
  /* false when the browser would not keep the list; the caller decides whether the change still stands for this visit */
  function saveUsers(list) {
    try { localStorage.setItem(UKEY, JSON.stringify(list)); return true; } catch (e) { return false; } finally { users = list; }
  }
  const freeId = () => { for (let i = 1; i <= CFA.maxUsers; i++) if (!users.some(u => u.id === String(i))) return String(i); return null; };

  /* ---------- saved progress (this browser only, one record per username) ---------- */
  const blank = () => ({ v: 1, exam: '2027-02-22', theme: 'auto', m: {}, c: {}, seen: {}, miss: [], custom: [], day: {}, saved: [] });
  let S = blank(), session = null;
  function save() {
    if (!user) return false;
    try { localStorage.setItem(keyFor('state', user.id), JSON.stringify(S)); return true; } catch (e) { toast('Progress could not be saved in this browser.'); }
  }
  const saveSession = () => {
    if (!user) return;
    const k = keyFor('session', user.id);
    try { session ? localStorage.setItem(k, JSON.stringify(session)) : localStorage.removeItem(k); } catch (e) { toast('This set could not be saved. Keep this tab open.'); }
  };
  /* Open one username’s study record, or none: with nobody chosen the app shows only the start screen and saves nothing. */
  function open(u) {
    user = u || null;
    try { user ? localStorage.setItem(CKEY, user.id) : localStorage.removeItem(CKEY); } catch (e) { /* the choice lasts for this visit only */ }
    S = Object.assign(blank(), user && progressOf(user.id));
    const old = user && stored(keyFor('session', user.id));
    session = CFA.validSession(old) ? old : null;
    CFA.setCustom(S.custom);
  }
  { const last = (() => { try { return localStorage.getItem(CKEY); } catch (e) { return null; } })(); open(users.find(u => u.id === last)); }

  const daysLeft = () => Math.round((new Date(S.exam + 'T00:00:00') - new Date(ymd(new Date()) + 'T00:00:00')) / 864e5);
  const modStat = id => S.m[id] || {};
  const done = id => !!modStat(id).n;
  function topicStat(t) {
    let ok = 0, no = 0;
    Object.keys(S.c).forEach(k => { const m = CFA.mods[k.split('|')[0]]; if (m && m.topic === t) { ok += S.c[k].ok; no += S.c[k].no; } });
    return { done: t.mods.filter(m => done(m.id)).length, total: t.mods.length, acc: ok + no ? ok / (ok + no) : null };
  }
  /* open weak spots, most-missed and most recent first */
  function weakList(only) {
    return Object.keys(S.c).filter(k => S.c[k].open && (!only || only.indexOf(k) >= 0)).map(k => {
      const i = k.indexOf('|'); return { k: k, mod: k.slice(0, i), c: k.slice(i + 1), s: S.c[k] };
    }).filter(x => CFA.mods[x.mod]).sort((a, b) => (b.s.no - a.s.no) || (b.s.t - a.s.t));
  }

  /* ---------- recording an answer ---------- */
  function concept(k) { return S.c[k] || (S.c[k] = { ok: 0, no: 0, streak: 0, open: false, t: 0 }); }
  function record(q, pick, deferSave = false, idk = false) {
    const ok = pick === q.a, now = Date.now(), d = ymd(new Date()), key = q.mod + '|' + q.c, out = { ok: ok, cleared: null, left: null };
    const dd = S.day[d] || (S.day[d] = [0, 0]); dd[0]++; if (ok) dd[1]++;
    if (q.key && q.src !== 'gen') S.seen[q.key] = [((S.seen[q.key] || [0])[0]) + 1, now, ok ? 1 : 0];
    // A correct answer only counts toward the concept the question actually tested.
    const c = concept(key);
    if (ok) {
      c.ok++;
      c.streak++;
      if (c.open && c.streak >= CLEAR) {
        c.open = false; c.cleared = now; out.cleared = key;
      } else if (c.open) out.left = CLEAR - c.streak;
    } else {
      c.streak = 0; c.no++; c.open = true; c.t = now; delete c.cleared;
    }
    if (!ok) {
      const miss = { t: now, mod: q.mod, c: q.c, q: q.q, o: q.o, p: pick, a: q.a, e: q.e, ol: q.ol ? 1 : 0, src: q.src };
      if (idk) miss.idk = 1;
      S.miss.unshift(miss);
      if (S.miss.length > 250) S.miss.length = 250;
    }
    if (!deferSave) save();
    return out;
  }

  /* ---------- starting sets of questions ---------- */
  function start(kind, title, qs, extra) {
    if (!qs.length) { toast('No questions are available for that choice yet.'); return; }
    expire();
    if (session && !session.done) {
      if (kind === 'module' && session.mod === extra.mod) { location.hash = '#/q'; return; }
      const warning = session.exam ? 'Unsubmitted answers will be lost.' : 'Your recorded answers will be kept.';
      if (!confirm(`Replace your unfinished set “${session.title}”? ${warning} Cancel to keep the set.`)) return;
    }
    session = Object.assign({ flags: [], review: false, kind: kind, title: title, qs: qs, i: 0, picks: [], fb: [], t0: Date.now(), exam: false, done: false }, extra || {});
    saveSession();
    if (location.hash === '#/q') render(); else location.hash = '#/q';
  }
  function startModule(id) { start('module', CFA.mods[id].t, CFA.moduleQuiz(id, S.seen, R), { mod: id }); }
  /* new questions on the concepts the candidate got wrong */
  function startDrill(only) {
    /* the six weakest concepts, two new questions each (three when there are only a few), so a set can clear them */
    const weak = weakList(only).slice(0, 6), used = {}, qs = [], per = weak.length <= 3 ? 3 : 2;
    for (let round = 0; round < per; round++) weak.forEach(w => {
      const x = CFA.fresh(w.mod, w.c, S.seen, R, used);
      if (!x) return;
      used[x.key] = (used[x.key] || 0) + 1; qs.push(x);
    });
    if (!qs.length) { toast('Nothing to practice yet. Missed questions will show up here.'); return; }
    start('drill', 'Weak spot practice', qs);
  }
  function inScope(scope) {
    if (scope === 'all') return () => true;
    if (scope === 'studied') return m => done(m.id) || !!modStat(m.id).r;
    if (scope === 's1' || scope === 's2') return m => m.topic.s === Number(scope[1]);
    return m => m.topic.id === scope;
  }
  function startMix(n, scope, exam) {
    const qs = R.shuffle(CFA.mix(n, inScope(scope), S.seen, R));
    if (!qs.length) { toast('Choose a topic or open a chapter first.'); return; }
    if (qs.length < n && !confirm(`This selection has ${qs.length} distinct questions. Start this shorter set?`)) return;
    const label = CFA.topics.find(t => t.id === scope)?.name || ({s1:'Session 1', s2:'Session 2', studied:'Opened chapters'})[scope];
    start('mix', (exam ? 'Timed practice' : 'Mixed practice') + (label ? ' · ' + label : ''), qs, { exam: !!exam, limit: exam ? qs.length * 90 : 0 });
  }
  /* A light exercise: ten concept questions with no calculations and no timer. It reviews the
     chapters already opened once there are enough of them to give some variety. */
  const LIGHT = 10, LIGHT_MIN = 5; /* the Practice card spells LIGHT_MIN out as “five” */
  const lightScope = () => modules.filter(inScope('studied')).length >= LIGHT_MIN ? 'studied' : 'all';
  function startLight() {
    let qs = CFA.mix(LIGHT, inScope(lightScope()), S.seen, R, { light: true });
    if (qs.length < LIGHT) qs = CFA.mix(LIGHT, inScope('all'), S.seen, R, { light: true });
    start('mix', 'Light exercise', R.shuffle(qs), { light: true });
  }
  const lightButton = (label, cls) => busy() && session.light
    ? `<a class="${cls}" href="#/q">Resume light exercise</a>`
    : `<button class="${cls}" data-act="light">${label}</button>`;
  /* “I don’t know” is graded as a miss. picks[] keeps a wrong choice as a stand-in, so scoring and
     copies of the app from before this button read the set the same way; idk[] marks the position. */
  const unsure = (s, i) => !!s.idk?.[i];
  const standIn = q => (q.a + 1) % 3;
  const unsureCount = s => (s.idk || []).filter(Boolean).length;
  function score() {
    let ok = 0; session.qs.forEach((q, i) => { if (session.picks[i] === q.a) ok++; });
    return { ok: ok, n: session.qs.length };
  }
  function finish() {
    const s = session; if (!s || s.done) return;
    s.done = true; s.t1 = s.exam ? Math.min(Date.now(), s.t0 + s.limit * 1000) : Date.now();
    if (s.exam) s.qs.forEach((q, i) => { if (s.picks[i] != null) record(q, s.picks[i], true, unsure(s, i)); });
    if (s.kind === 'module') {
      const st = S.m[s.mod] || (S.m[s.mod] = {}), sc = score();
      st.n = (st.n || 0) + 1; st.last = Date.now();
      if (st.best == null || sc.ok / sc.n > st.best) { st.best = sc.ok / sc.n; st.bestOf = [sc.ok, sc.n]; }
    }
    if (s.exam || s.kind === "module") save();
    saveSession();
  }

  /* ---------- small view helpers ---------- */
  let toastT = 0;
  function toast(msg) {
    const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3200);
  }
  const explain = q => Array.isArray(q.e)
    ? (q.ol ? '<ol class="steps">' : '<ul class="why">') + q.e.map(x => '<li>' + mk(String(x).replace(/^(Accurate|Not accurate):/, '**$1:**')) + '</li>').join('') + (q.ol ? '</ol>' : '</ul>')
    : (q.e ? '<p>' + mk(q.e) + '</p>' : '');
  const where = m => esc(m.topic.short) + ' ' + m.n;
  /* “Reveal detailed explanation”: why each of the other choices is wrong, then the part of the chapter’s lesson
     the question draws on. It is closed until asked for. link adds a way to the lesson where the page has none. */
  function detailed(q, link) {
    const d = CFA.detail(q); if (!d) return '';
    const m = CFA.mods[d.mod], named = q.c && q.c !== 'Imported question';
    let h = '';
    if (d.others.length) h += '<h3>Why the other ' + (d.others.length === 1 ? 'choice is' : 'choices are') + ' wrong</h3><ul class="dwrong">' +
      d.others.map(x => '<li><span class="bub">' + 'ABC'[x.i] + '</span><div><b>' + mk(x.t) + '</b>' + mk(x.why) + '</div></li>').join('') + '</ul>';
    h += '<h3>' + (named ? 'The concept: ' + esc(q.c) : 'The concept') + '</h3><p class="dfrom">From the lesson in ' + where(m) + ', ' + esc(m.t) + '</p><p class="dgist">' + mk(d.gist) + '</p>';
    if (d.ideas.length) h += '<ul class="pts">' + d.ideas.map(p => '<li>' + mk(p) + '</li>').join('') + '</ul>';
    /* a chapter can name its reference list (“The seven Standards”); a selection from it is headed “From the seven Standards” */
    const fhead = !m.fh ? (d.formulas.length === 1 ? 'Formula' : 'Formulas') : d.formulas.length < m.f.length ? 'From ' + m.fh[0].toLowerCase() + m.fh.slice(1) : m.fh;
    if (d.formulas.length) h += '<h3>' + esc(fhead) + '</h3><dl class="formulas">' + d.formulas.map(f => '<div><dt>' + mk(f[0]) + '</dt><dd>' + mk(f[1]) + '</dd></div>').join('') + '</dl>';
    if (d.example) h += '<h3>A worked example from the lesson</h3><div class="ex"><p>' + mk(d.example[0]) + '</p><ol class="steps">' + d.example.slice(1).map(x => '<li>' + mk(x) + '</li>').join('') + '</ol></div>';
    if (d.traps.length) h += '<h3>' + (d.traps.length === 1 ? 'Exam trap' : 'Exam traps') + '</h3><ul class="traps">' + d.traps.map(p => '<li>' + mk(p) + '</li>').join('') + '</ul>';
    if (link) h += '<a class="dmore" href="#/m/' + m.id + '">Open the full lesson' + icon('more') + '</a>';
    return '<details class="detail"><summary><span class="dshow">Reveal detailed explanation</span><span class="dhide">Hide detailed explanation</span>' + icon('more') + '</summary><div class="dbody">' + h + '</div></details>';
  }
  const tagText = { 'new': 'New in 2027', changed: 'Revised for 2027' };
  /* a question shown after the fact, with the candidate's pick marked */
  function reviewed(q, pick, idk) {
    if (idk) pick = null;
    return '<div class="stem">' + mk(q.q) + '</div><ul class="ropts">' + q.o.map((o, i) =>
      '<li class="' + (i === q.a ? 'ok' : i === pick ? 'no' : '') + '"><span class="bub">' + 'ABC'[i] + '</span><span>' + mk(o) +
      (i === q.a ? ' <em>correct answer</em>' : i === pick ? ' <em>your answer</em>' : '') + '</span></li>').join('') + '</ul>' +
      (idk ? '<p class="meta">You answered “I don’t know”.</p>' : '') + explain(q) + detailed(q);
  }
  function statusOf(m) {
    const st = modStat(m.id);
    if (st.n) return '<span class="st done">Best ' + st.bestOf[0] + ' of ' + st.bestOf[1] + '</span>';
    if (st.r) return '<span class="st read">Opened</span>';
    return '<span class="st">Not started</span>';
  }

  /* ---------- screens ---------- */
  const paths = {
    qm:'M3 18h18M6 15v-4m6 4V5m6 10V8', ec:'M2 12h20M12 2a10 10 0 1 0 .01 0M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
    cf:'M3 7h18v13H3zM9 7V4h6v3M3 12h18m-11 0v2h4v-2',
    fsa:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h6',
    eq:'M3 17l6-7 4 4 8-9M15 5h6v6', fi:'M3 10h18L12 4zM6 13v4m6-4v4m6-4v4M3 20h18',
    dr:'M3 17c5 0 6-10 11-10h7M3 7c5 0 6 10 11 10h7m-3-3 3 3-3 3M18 4l3 3-3 3',
    ai:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
    pc:'M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a9 9 0 0 0-8-8',
    et:'M12 3v17m-4 0h8M3 7h18M6 7l-4 8q4 3 8 0zm12 0-4 8q4 3 8 0z',
    go:'M4 12h16m-7-7 7 7-7 7', more:'M9 5l7 7-7 7', search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6',
    save:'M6 3h12v18l-6-4-6 4z', flag:'M5 22V4q4-2 8 0t7 0v10q-4 2-7 0t-8 0'
  };
  const icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
  const dateLabel = (d, opts) => d.toLocaleDateString('en-US', opts || {month:'short', day:'numeric', year:'numeric'});
  const busy = () => session && !session.done;
  const resume = () => busy() ? `<a class="strip" href="#/q"><span><b>In progress</b> · ${esc(session.title)} · ${session.picks.filter(x => x != null).length} of ${session.qs.length} answered${session.exam ? ' · Timer running' : ''}</span><span class="go">Resume</span></a>` : '';
  function vToday() {
    const d = daysLeft(), weak = weakList(), completed = CFA.order.filter(done).length;
    const total = CFA.order.length, left = total - completed, td = S.day[ymd(new Date())] || [0, 0];
    const opened = CFA.order.filter(id => !done(id) && modStat(id).r);
    const next = opened.sort((a,b) => modStat(b).r - modStat(a).r)[0] || CFA.order.find(id => !done(id));
    const m = CFA.mods[next], active = busy(), exam = dateLabel(new Date(S.exam + 'T00:00:00'));
    const title = active ? session.title : next ? m.t : 'Mixed practice';
    const label = active ? `In progress · ${session.picks.filter(x => x != null).length} of ${session.qs.length} answered${session.exam ? ' · Timer running' : ''}`
      : next ? `${modStat(next).r ? 'Continue' : 'Up next'} · ${m.topic.name} · ${m.n} / ${m.topic.mods.length}` : 'All chapters complete';
    const primary = active ? 'Resume set' : !next ? 'Set up practice' : modStat(next).r ? 'Continue chapter' : 'Start chapter';
    let plan;
    if (d < 0) plan = 'Your exam date has passed. <a href="#/settings">Update the date</a> to plan a new review.';
    else if (!d) plan = 'Exam day. Revisit your saved formulas or a few familiar questions.';
    else if (!left) plan = 'All chapters complete. Use mixed sets and review any remaining weak spots.';
    else if (d <= 14) plan = `${plural(left, 'chapter')} left. Focus on missed concepts and timed sets before your exam.`;
    else {
      const per = left / (d - 14);
      const pace = per < 1 ? plural(Math.ceil(per * Math.min(7,d-14)), 'chapter') + ' this week' :
        (Number.isInteger(per) ? plural(per, 'chapter') : `${Math.floor(per)}–${Math.ceil(per)} chapters`) + ' a day';
      plan = `Aim for <b>${pace}</b> to leave the last two weeks for review.`;
    }
    const ring = Math.round(100 * completed / total);
    return `<p class="who"><span>Studying as <b>${esc(user.name)}</b></span><button class="link" data-act="switchuser">Switch user</button></p>
    <section class="hero">
      <div class="eyebrow"><i></i>${esc(label)}</div>
      <h1>${esc(title)}</h1>
      <div class="hero-actions"><a class="btn" href="${active ? '#/q' : next ? '#/m/' + next : '#/practice'}">${primary} ${icon('go')}</a>
      ${active ? '<a class="alt" href="#/learn">Browse chapters</a>' : '<button class="alt" data-act="quick">10 mixed questions</button>'}</div>
    </section>
    <div class="board">
      <aside>
        <section class="panel plan"><h2>Study plan</h2>
          <div class="completion"><div class="ring" style="--fill:${ring}%"><b>${ring}%</b></div>
          <div><strong>${completed} of ${total}</strong><span>Chapters completed</span></div></div>
          <p>${plan}</p>
          <a class="rowlink" href="#/settings"><span>Exam date</span><b>${exam}</b>${icon('more')}</a>
        </section>
        <section class="panel activity"><div class="sectionline"><h2>Today</h2><span>${dateLabel(new Date(),{weekday:'short', month:'short',day:'numeric'})}</span></div>
          <div class="scores"><div><strong>${td[0]}</strong>Answered</div><div><strong>${td[1]}</strong>Correct</div><div><strong>${td[0] ? pct(td[1] / td[0]) : '–'}</strong>Accuracy</div></div>
          <a class="rowlink" href="#/mistakes"><span>Open weak spots</span><b>${weak.length}</b>${icon('more')}</a>
          ${weak.length ? '<button class="btn red" data-act="drill">Practice weak spots</button>' : ''}
          ${lightButton(LIGHT + '-question light exercise', 'btn ghost')}
          <p class="lightnote">Quick concept questions. No calculator, no timer.</p>
        </section>
        ${session?.done ? '<a class="rowlink panel" href="#/q">View last results' + icon('more') + '</a>' : ''}
      </aside>
      <section class="panel progress"><div class="sectionline"><h2>Topic progress</h2><a href="#/learn">All chapters ${icon('go')}</a></div>${ledger()}</section>
    </div><p class="meta fine">Independent study aid. Not affiliated with or endorsed by CFA Institute.</p>`;
  }
  function ledger() {
    const all = { ok: 0, no: 0 };
    Object.keys(S.c).forEach(k => { if (CFA.mods[k.split('|')[0]]) { all.ok += S.c[k].ok; all.no += S.c[k].no; } });
    return `<table class="ledger"><thead><tr><th scope="col">Topic</th><th scope="col">Weight</th><th scope="col">Done</th><th scope="col">Accuracy</th><td></td></tr></thead><tbody>` +
      CFA.topics.map(t => {
        const s = topicStat(t);
        return `<tr><th scope="row"><a href="#/t/${t.id}"><span class="topicicon">${icon(t.id)}</span>${esc(t.name)}</a></th><td>${t.w[0]}–${t.w[1]}%</td>
          <td><span class="completionbar"><i class="meter"><i style="width:${100*s.done/s.total}%"></i></i>${s.done}/${s.total}</span></td>
          <td>${s.acc == null ? '–' : pct(s.acc)}</td><td>${icon('more')}</td></tr>`;
      }).join('') +
      `</tbody><tfoot><tr><th scope="row">Overall</th><td>100%</td><td>${CFA.order.filter(done).length}/${CFA.order.length}</td><td>${all.ok + all.no ? pct(all.ok / (all.ok + all.no)) : '–'}</td><td></td></tr></tfoot></table>`;
  }

  // Search indexes use the same lesson fields as the chapter pages.
  const plain = s => s.toLowerCase().normalize('NFKD').replace(/['’]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const matches = (q, text) => plain(q).split(' ').every(word => text.includes(word));
  const modules = CFA.order.map(id => CFA.mods[id]);
  const chapterIndex = modules.map(m => plain([m.t,m.topic.name,m.topic.short,m.gist,...m.pts,...(m.f || []).flat(),...(m.trap || []),...m.gen.map(g => g.c),...m.st.map(p => p.c)].join(' ')));
  const formulaIndex = modules.flatMap(m => (m.f || []).map(([name,body],i) => ({
    m, name, body, id:m.id + ':' + i, text:plain([m.t,m.topic.name,m.topic.short,name,body].join(' '))
  })));
  const filters = {learn:'', formulas:'', topic:'', saved:false, hide:false};
  const searchBox = (id,label) => `<label class="search">${icon('search')}<input id="${id}" type="search" aria-label="${label}" value="${esc(filters[id])}" placeholder="${label}" autocomplete="off"></label>`;
  function chapterRows() {
    const q = filters.learn.trim();
    if (!q) return '<ul class="rows">' + CFA.topics.map(t => {
      const s = topicStat(t);
      return `<li><a href="#/t/${t.id}"><span class="topicicon">${icon(t.id)}</span><span class="rmain"><b>${esc(t.name)}</b><small>${t.w[0]}–${t.w[1]}% of the exam · Session ${t.s}</small></span><span class="rside">${s.done}/${s.total}<i class="meter"><i style="width:${100*s.done/s.total}%"></i></i></span>${icon('more')}</a></li>`;
    }).join('') + '</ul>';
    const found = modules.filter((m,i) => matches(q,chapterIndex[i])).sort((a,b) => matches(q,plain(b.t)) - matches(q,plain(a.t)));
    return `<p class="meta" role="status">${found.length ? plural(found.length,'chapter') : 'No matches. Try a shorter term or a topic name.'}</p><ul class="rows">` +
      found.map(m => `<li><a href="#/m/${m.id}"><span class="rmain"><b>${esc(m.t)}</b><small>${esc(m.topic.name)} · Chapter ${m.n} · ${statusOf(m)}</small></span>${icon('more')}</a></li>`).join('') + '</ul>';
  }
  function vLearn() {
    return `<h1>Chapters</h1><p class="meta">2027 curriculum · ${CFA.topics.length} topics · ${CFA.order.length} chapters</p>
      ${searchBox('learn','Search chapters, concepts or formulas')}<div id="chapterRows">${chapterRows()}</div>`;
  }
  function bookmark(id,name) {
    const on = S.saved.includes(id);
    return `<button class="bookmark" data-act="saveformula" data-id="${id}" aria-label="Bookmark ${esc(name)}" aria-pressed="${on}" title="${on ? 'Remove bookmark' : 'Save for review'}">${icon('save')}</button>`;
  }
  function formulaRows() {
    const found = formulaIndex.filter(f => (!filters.topic || filters.topic === f.m.topic.id) &&
      (!filters.saved || S.saved.includes(f.id)) && matches(filters.formulas, f.text));
    if (!found.length) return `<p class="empty" role="status">${filters.saved && !S.saved.length ? 'Select the bookmark beside a formula to save it here.' : 'No matches. Try another topic or clear your search.'}</p>`;
    let prev;
    return `<p class="meta" role="status">${found.length === 1 ? '1 entry' : found.length + ' entries'}</p>` + found.map(f => {
      const header = prev === f.m ? '' : `<h2><a href="#/m/${f.m.id}">${where(f.m)} · ${esc(f.m.t)} ${icon('more')}</a></h2>`;
      prev = f.m;
      return header + `<div class="formula"><details${filters.hide ? '' : ' open'}><summary>${mk(f.name)}</summary><div class="equation">${mk(f.body)}</div></details>${bookmark(f.id,f.name)}</div>`;
    }).join('');
  }
  function vFormulas() {
    return `<h1>Formulas</h1><p class="meta">Formulas and ethics standards from your lessons. Hide the answers to test your recall.</p>
      <div class="filter-row">${searchBox('formulas','Search formulas or standards')}
      <select id="formula-topic" aria-label="Filter by topic"><option value="">All topics</option>${CFA.topics.map(t => `<option value="${t.id}"${filters.topic === t.id ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select></div>
      <div class="toggles"><label><input type="checkbox" id="saved" ${filters.saved ? 'checked' : ''}> Saved only (<span id="savecount">${S.saved.length}</span>)</label>
      <label><input type="checkbox" id="hide" ${filters.hide ? 'checked' : ''}> Hide answers</label></div>
      <div id="formulaRows">${formulaRows()}</div>`;
  }
  function vTopic(t) {
    const s = topicStat(t);
    return '<p class="crumb"><a href="#/learn">Chapters</a></p><h1>' + esc(t.name) + '</h1><p class="meta">' + t.w[0] + '–' + t.w[1] + '% of the exam, session ' + t.s + '. ' + s.done + ' of ' + s.total + ' chapters done' + (s.acc == null ? '.' : ', ' + pct(s.acc) + ' of answers right.') + '</p>' +
      (t.note ? '<p class="note">' + mk(t.note) + '</p>' : '') + '<ol class="rows mods">' +
      t.mods.map(m => '<li><a href="#/m/' + m.id + '"><span class="num">' + m.n + '</span><span class="rmain"><b>' + esc(m.t) + '</b><small>' + statusOf(m) + (m.tag ? ' <span class="tag">' + tagText[m.tag] + '</span>' : '') + '</small></span></a></li>').join('') + '</ol>' +
      '<button class="btn ghost" data-act="mixtopic" data-id="' + t.id + '">10 mixed questions on this topic</button>';
  }
  function vModule(m) {
    const st = S.m[m.id] || (S.m[m.id] = {}), i = CFA.order.indexOf(m.id), prev = CFA.order[i - 1], nx = CFA.order[i + 1];
    if (!st.n) { st.r = Date.now(); save(); }
    const nq = m.qs.length + m.cq.length + m.st.length + m.gen.length;
    let h = '<article class="lesson"><p class="crumb"><a href="#/t/' + m.topic.id + '">' + esc(m.topic.name) + '</a>, module ' + m.n + ' of ' + m.topic.mods.length + (m.tag ? ' <span class="tag">' + tagText[m.tag] + '</span>' : '') + '</p>' +
      '<h1>' + esc(m.t) + '</h1><p class="gist">' + mk(m.gist) + '</p>' +
      '<h2>Key ideas</h2><ul class="pts">' + m.pts.map(p => '<li>' + mk(p) + '</li>').join('') + '</ul>';
    if (m.f && m.f.length) h += '<h2>' + esc(m.fh || 'Formulas') + '</h2><dl class="formulas">' + m.f.map((f,i) => '<div><dt>' + bookmark(m.id + ':' + i,f[0]) + mk(f[0]) + '</dt><dd>' + mk(f[1]) + '</dd></div>').join('') + '</dl>';
    if (m.ex) h += '<h2>Worked example</h2><div class="ex"><p>' + mk(m.ex[0]) + '</p><details><summary>Show the solution step by step</summary><ol class="steps">' + m.ex.slice(1).map(x => '<li>' + mk(x) + '</li>').join('') + '</ol></details></div>';
    if (m.trap && m.trap.length) h += '<h2>Exam traps</h2><ul class="traps">' + m.trap.map(p => '<li>' + mk(p) + '</li>').join('') + '</ul>';
    h += '</article><div class="cta"><button class="btn" data-act="quiz" data-id="' + m.id + '">' + (busy() && session.mod === m.id ? 'Resume questions' : st.n ? 'Try another set' : 'Answer the questions') + '</button>' +
      '<p class="meta">' + nq + ' questions' + (m.gen.length || m.st.length ? ', with new numbers and statements each time' : '') + '. ' + (st.n ? 'Best so far: ' + st.bestOf[0] + ' of ' + st.bestOf[1] + '.' : 'Anything you miss goes into your mistake notebook.') + '</p></div>' +
      '<nav class="pager">' + (prev ? '<a href="#/m/' + prev + '">Previous chapter</a>' : '<span></span>') + (nx ? '<a href="#/m/' + nx + '">Next chapter</a>' : '<span></span>') + '</nav>';
    return h;
  }

  const isFlagged = i => !!session.flags?.[i];
  const answered = s => s.picks.filter(v => v != null).length;
  function examMap(s,head) {
    const n = s.qs.length, left = n - answered(s), flags = (s.flags || []).filter(Boolean).length, dk = unsureCount(s);
    return `<div class="quiz">${head}<h1>Review your answers</h1>
      <p class="meta">${answered(s) - dk} answered · ${left} unanswered · ${flags} flagged${dk ? ` · ${dk} “I don’t know”` : ''}</p>
      <div class="map">${s.qs.map((q,i) => {
        const picked = s.picks[i] != null, idk = unsure(s, i);
        return `<button data-act="jump" data-i="${i}" class="${idk ? 'unsure' : picked ? 'answered' : ''} ${isFlagged(i) ? 'flagged' : ''}"
          aria-label="Question ${i+1}, ${idk ? 'marked I don’t know' : picked ? 'answered' : 'unanswered'}${isFlagged(i) ? ', flagged' : ''}">${i+1}${isFlagged(i) ? icon('flag') : ''}</button>`;
      }).join('')}</div>
      <p class="meta">Filled squares are answered. ${dk ? 'Dashed squares are marked “I don’t know”. ' : ''}Select a number to revisit it.${left ? ' Unanswered questions count as incorrect in this score.' : ''}</p>
      <div class="after">${left ? `<button class="btn" data-act="jump" data-i="${s.qs.findIndex((q,i) => s.picks[i] == null)}">Next unanswered</button>` : ''}
      ${flags ? `<button class="btn ghost" data-act="jump" data-i="${s.flags.findIndex(Boolean)}">First flagged</button>` : ''}
      <button class="btn ${left ? 'ghost' : ''}" data-act="submitset">Submit set</button></div></div>`;
  }
  function vQuiz() {
    const s = session;
    if (!s) return '<h1>No questions in progress</h1><p class="meta">Start from a chapter, your mistake notebook or mixed practice.</p><a class="btn" href="#/">Go to today</a>';
    if (s.done) return vResults();
    const head = `<div class="qhead"><button class="link" data-act="leave">Leave</button>
      <span class="count">${s.review ? 'Timed practice' : `Question ${s.i+1} of ${s.qs.length}`}</span>
      ${s.limit ? '<span class="timer" role="timer" id="timer"></span>' : '<span></span>'}</div>
      <div class="bar"><i style="width:${100*answered(s)/s.qs.length}%"></i></div>`;
    if (s.exam && s.review) return examMap(s,head);
    const q = s.qs[s.i], pick = s.picks[s.i], shown = !s.exam && pick != null, m = CFA.mods[q.mod], fb = s.fb[s.i] || {};
    const dk = unsure(s, s.i), chosen = dk ? null : pick;
    let h = '<div class="quiz">' + head;
    if (s.exam) h += `<div class="examnav"><button class="link" data-act="flag" aria-pressed="${isFlagged(s.i)}">${icon('flag')} ${isFlagged(s.i) ? 'Flagged' : 'Flag for review'}</button><button class="link" data-act="review">Review all (${answered(s)}/${s.qs.length})</button></div>`;
    if (!s.exam && m) h += '<p class="qfrom">' + where(m) + ', ' + esc(m.t) + (q.repeat ? ' · Repeat question' : '') + '</p>';
    h += '<div class="stem">' + mk(q.q) + '</div><div class="opts">' + q.o.map((o, i) => {
      let c = 'opt';
      if (shown) c += i === q.a ? ' ok' : i === chosen ? ' no' : ' dim'; else if (chosen === i) c += ' sel';
      return '<button class="' + c + '" data-act="pick" data-i="' + i + '"' + (shown ? ' disabled' : ' aria-pressed="' + (chosen === i) + '"') + '><span class="bub">' + 'ABC'[i] + '</span><span class="otext">' + mk(o) + '</span></button>';
    }).join('');
    /* a fourth choice: file the question in the mistake notebook without guessing */
    if (!shown || dk) h += '<button class="opt idk' + (shown ? ' no' : dk ? ' sel' : '') + '" data-act="idk"' + (shown ? ' disabled' : ' aria-pressed="' + dk + '"') + '><span class="bub">?</span><span class="otext">I don’t know' +
      (shown ? '' : '<small>' + (s.exam ? 'Counts as a miss and goes to my mistakes when I submit' : 'Show the answer and add it to my mistakes') + '</small>') + '</span></button>';
    h += '</div>';
    if (!shown) h += '<p class="keyhint">Press A, B or C to choose an answer, or D if you don’t know. Press Enter to continue.</p>';
    if (shown) {
      const ok = pick === q.a;
      h += '<div class="fb ' + (ok ? 'ok' : 'no') + '" id="fb" role="status"><p class="verdict">' + (ok ? 'Correct.' : (dk ? 'The answer is ' : 'Not quite. The answer is ') + 'ABC'[q.a] + '.') + '</p>' + explain(q) +
        '<p class="filed">' + (ok
          ? (fb.cleared ? 'Weak spot cleared: ' + esc(fb.cleared.slice(fb.cleared.indexOf('|') + 1)) + '.' : fb.left ? plural(fb.left, 'more correct answer') + ' in a row clears this weak spot.' : '')
          : 'Filed in your mistake notebook under “' + esc(q.c) + '”.') + '</p></div>' + detailed(q, true);
    }
    const last = s.i + 1 === s.qs.length;
    h += `<div class="qfoot">${s.exam && s.i ? '<button class="link" data-act="prev">Previous</button>' : ''}
      <button class="btn" data-act="next"${pick == null && !s.exam ? ' disabled' : ''}>${last ? s.exam ? 'Review answers' : 'See my results' : s.exam && pick == null ? 'Skip' : 'Next question'}</button></div></div>`;
    return h;
  }
  function vResults() {
    const s = session, sc = score(), missed = [], seenK = {};
    s.qs.forEach((q, i) => { const k = q.mod + '|' + q.c; if (s.picks[i] != null && s.picks[i] !== q.a && !seenK[k]) { seenK[k] = 1; missed.push(k); } });
    const openMissed = missed.filter(k => S.c[k] && S.c[k].open), nx = s.kind === 'module' ? CFA.order[CFA.order.indexOf(s.mod) + 1] : null;
    const secs = Math.max(0,Math.round((s.t1 - s.t0) / 1000)), blanks = sc.n - answered(s), dk = unsureCount(s);
    const timedOut = s.exam && s.t1 >= s.t0 + s.limit * 1000;
    let h = `<div class="results"><h1>${sc.ok} of ${sc.n} correct · ${pct(sc.ok/sc.n)}</h1>
      <p class="meta">${esc(s.title)} · ${Math.floor(secs/60)}m ${secs%60}s${timedOut ? ' · Time expired' : ''}</p>
      <p>${sc.ok} correct · ${sc.n - blanks - sc.ok - dk} incorrect${dk ? ` · ${dk} “I don’t know”` : ''}${s.exam ? ` · ${blanks} unanswered` : ''}</p>`;
    if (blanks) h += `<p class="meta">Blanks lower your set score. Only attempted questions affect topic accuracy and your mistake notebook.</p><button class="btn ghost" data-act="blanks">Practice ${blanks} unanswered</button>`;
    if (openMissed.length) h += '<section class="redpen"><p><b>' + plural(openMissed.length, 'weak spot') + '</b> from this set: ' + openMissed.map(k => esc(k.slice(k.indexOf('|') + 1))).join(', ') + '.</p><button class="btn red" data-act="drillset" data-k="' + esc(JSON.stringify(openMissed)) + '">Review these weak spots</button></section>';
    else if (!blanks) h += '<p class="allgood">No new weak spots from this set.</p>';
    h += '<div class="after">' + (nx ? '<a class="btn" href="#/m/' + nx + '">Go to the next chapter</a>' : '') +
      (s.kind === 'module' ? '<button class="btn ghost" data-act="quiz" data-id="' + s.mod + '">Try a new set on this chapter</button>' : '') +
      (s.light ? '<button class="btn ghost" data-act="light">Another light exercise</button>' : '') +
      '<a class="btn ghost" href="#/">Back to today</a></div>';
    h += `<div class="sectionline"><h2>Review</h2>${s.qs.some((q,i) => s.picks[i] !== q.a || isFlagged(i)) ? '<label><input type="checkbox" id="needs-review"> Missed or flagged only</label>' : ''}</div>
      <div class="review">` + s.qs.map((q,i) => {
        const p = s.picks[i], ok = p === q.a, m = CFA.mods[q.mod], idk = unsure(s, i);
        return `<details class="${ok ? '' : 'no'}" data-needs="${!ok || isFlagged(i)}"><summary>
          <span class="mark">${ok ? '✓' : p == null ? '–' : idk ? '?' : '✗'}</span>
          <span><b>${i+1}. ${esc(q.c)}${isFlagged(i) ? ' · Flagged' : ''}${p == null ? ' · Unanswered' : idk ? ' · I don’t know' : ''}</b><br>
          ${esc(q.q.replace(/\n/g,' ').replace(/\*\*|==/g,'').slice(0,90))}${q.q.length > 90 ? '…' : ''}</span></summary>
          ${reviewed(q,p,idk)}<p><a href="#/m/${m.id}">Review lesson · ${esc(m.t)}</a></p></details>`;
      }).join('') + '</div></div>';
    return h;
  }

  function vMistakes() {
    const weak = weakList(), cleared = Object.keys(S.c).filter(k => !S.c[k].open && S.c[k].cleared).length;
    let h = '<div class="notebook"><h1>Mistake notebook</h1><p class="lead">Each incorrect answer is filed by concept. Get <b>two in a row</b> right on that concept to clear it. Practice uses new numbers or statements when available.</p>';
    if (!weak.length) h += '<p class="empty">' + (cleared ? 'No open weak spots. ' + plural(cleared, 'concept') + ' cleared so far.' : 'Nothing here yet. Answer the questions at the end of a chapter and the ones you miss will be collected on this page.') + '</p>';
    else {
      h += '<button class="btn red" data-act="drill">Practice ' + (weak.length === 1 ? 'this weak spot' : weak.length > 6 ? 'your 6 weakest spots' : 'these ' + weak.length + ' weak spots') + '</button>';
      CFA.topics.forEach(t => {
        const mine = weak.filter(w => CFA.mods[w.mod].topic === t); if (!mine.length) return;
        h += '<h2>' + esc(t.name) + '</h2><ul class="weak">' + mine.map(w => {
          const m = CFA.mods[w.mod], qs = S.miss.filter(x => x.mod === w.mod && x.c === w.c).slice(0, 3);
          return '<li><details><summary><span class="wname">' + esc(w.c) + '</span><span class="wmeta">' + where(m) + ', missed ' + (w.s.no === 1 ? 'once' : w.s.no + ' times') +
            '<span class="ticks" aria-label="' + w.s.streak + ' of ' + CLEAR + ' correct answers towards clearing">' + [0, 1].map(i => '<i' + (i < w.s.streak ? ' class="on"' : '') + '></i>').join('') + '</span></span></summary>' +
            '<div class="wbody">' + qs.map(x => reviewed(x, x.p, x.idk)).join('<hr>') + '<p><button class="btn ghost" data-act="drillone" data-k="' + esc(w.k) + '">Practice this concept</button> <a href="#/m/' + m.id + '">Reread the lesson</a></p></div></details></li>';
        }).join('') + '</ul>';
      });
    }
    if (weak.length) h += '<h2>More questions from an AI assistant</h2><p class="lead">For extra questions, copy this request into an AI assistant. Check its answers before pasting them below. The questions are added to your chapters and to this notebook’s practice sets.</p>' +
      '<button class="btn ghost" data-act="copyprompt">Copy the request</button><label class="lbl" for="aiin">Paste the assistant’s answer</label><textarea id="aiin" rows="4" placeholder="[{&quot;module&quot;: ..."></textarea><button class="btn ghost" data-act="aiimport">Add these questions</button>' +
      (S.custom.length ? '<p class="meta">' + plural(S.custom.length, 'imported question') + ' so far.</p>' : '');
    return h + '</div>';
  }
  function aiPrompt() {
    const weak = weakList().slice(0, 10), n = Math.min(20, Math.max(6, weak.length * 2));
    const ex = S.miss.filter(x => weak.some(w => w.mod === x.mod && w.c === x.c)).slice(0, 5);
    return ['I am preparing for the CFA Level I exam (2027 curriculum). Write ' + n + ' new multiple-choice practice questions on my weak concepts listed below, spread evenly across them.',
      'Rules: Level I style and difficulty. A short stem. Exactly three answer choices, one correct. Wrong choices should reflect common mistakes. Use calculations where the concept is quantitative. Write original questions; do not copy or lightly reword my examples.', '',
      'My weak concepts:'].concat(weak.map(w => '- module "' + w.mod + '" (' + CFA.mods[w.mod].topic.name + ': ' + CFA.mods[w.mod].t + '), concept "' + w.c + '", missed ' + w.s.no + ' time(s)'), ['',
      'Questions I recently got wrong, for calibration only:'], ex.map((x, i) => (i + 1) + '. ' + x.q.replace(/\n/g, ' ') + (x.idk ? ' (I did not know the answer. Correct: ' : ' (I chose: ' + x.o[x.p] + '. Correct: ') + x.o[x.a] + ')'), ['',
      'Reply with ONLY a JSON array and no other text, in exactly this shape:',
      '[{"module":"<module id exactly as listed, e.g. qm3>","concept":"<concept name exactly as listed>","q":"<question>","correct":"<correct choice>","wrong":["<wrong choice>","<wrong choice>"],"explain":"<step-by-step explanation>"}]']).join('\n');
  }

  function vPractice() {
    const studied = modules.filter(inScope('studied')).length;
    const radio = (name,val,label,on) => `<label class="chip"><input type="radio" name="${name}" value="${val}"${on ? ' checked' : ''}><span>${label}</span></label>`;
    return resume() + `<h1>Practice</h1>
      <section class="panel lightcard"><div><h2>Light exercise</h2>
        <p>${LIGHT} quick concept questions with the explanation after each one. No calculations, no timer. ${lightScope() === 'studied' ? `From the ${studied} chapters you’ve opened.` : 'From all chapters until you’ve opened five.'}</p></div>
        ${lightButton('Start light exercise', 'btn')}</section>
      <h2>Mixed practice</h2><p class="meta">Build a set using the 2027 topic weights. Choose a session to focus on its five topics.</p>
      <form id="pform">
        <fieldset><legend>Questions</legend><div class="chips">${[10,30,90].map(n => radio('n',n,n,n===10)).join('')}</div></fieldset>
        <fieldset><legend>Topics</legend><select id="ptopic" name="scope" aria-label="Question scope">
          <option value="all">All ${CFA.order.length} chapters</option>
          <option value="studied"${studied ? ' selected' : ' disabled'}>Opened chapters (${studied})</option>
          <optgroup label="Exam sessions"><option value="s1">Session 1</option><option value="s2">Session 2</option></optgroup>
          <optgroup label="Single topic">${CFA.topics.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</optgroup>
        </select><p class="meta" id="scopehint"></p></fieldset>
        <fieldset><legend>Mode</legend><div class="chips">${radio('mode','study','Study',true)}${radio('mode','exam','Timed')}</div></fieldset>
        <p id="practicehint" class="meta" role="status"></p><button class="btn" type="submit">Start practice</button>
      </form>`;
  }
  function practicePreview() {
    const form = document.getElementById('pform'); if (!form) return;
    const f = new FormData(form), scope = f.get('scope'), timed = f.get('mode') === 'exam';
    const n = Number(f.get('n'));
    const size = CFA.mix(n,inScope(scope),S.seen,CFA.R(27)).length;
    const limited = size < n;
    document.getElementById('scopehint').textContent = scope === 's1' || scope === 's2'
      ? CFA.topics.filter(t => t.s === Number(scope[1])).map(t => t.name).join(' · ') : '';
    document.getElementById('practicehint').textContent =
      (limited ? `Only ${size} distinct questions are available. Expand the selection for ${n}. ` : '') +
      (timed ? `${size * 1.5} minutes total. Flag questions and change answers before you submit. The timer keeps running if you leave.` : 'See an explanation after each answer. No time limit.');
    form.querySelector('button[type=submit]').textContent = `Start ${size} questions`;
  }

  /* ---------- the start screen: a username keeps each person's study record apart ---------- */
  function vStart() {
    const field = (label, button) => `<form id="uform" novalidate><label class="lbl" for="uname">${label}</label>
      <input type="text" id="uname" maxlength="24" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" aria-describedby="uerr">
      <p class="uerr" id="uerr" role="alert"></p><button class="btn" type="submit">${button}</button></form>`;
    const fine = '<p class="meta fine">Usernames and progress stay on this device. There is no password, so anyone who uses this device can open any username.</p>';
    if (!users.length) return `<div class="start"><section class="hero"><h1>Choose a username</h1>
      <p>Your progress, mistakes and saved formulas are kept under it, apart from anyone else’s.</p></section>
      <section class="panel">${progressOf('1') ? '<p class="carry">The progress already saved on this device will carry over to the username you enter.</p>' : ''}
      ${field('Username', 'Start studying')}${fine}</section></div>`;
    const done = u => { const x = progressOf(u.id), n = x ? CFA.order.filter(id => x.m[id] && x.m[id].n).length : 0; return n ? n + ' of ' + CFA.order.length + ' chapters done' : 'No chapters done yet'; };
    return `<div class="start"><section class="hero"><h1>Who’s studying?</h1><p>Choose your username to carry on.</p></section>
      <section class="panel"><ul class="userlist">${users.map(u => `<li><button data-act="useras" data-id="${u.id}"><span><b>${esc(u.name)}</b><small>${done(u)}</small></span>${icon('more')}</button></li>`).join('')}</ul>
      ${freeId() ? '<h2>Someone new?</h2>' + field('New username', 'Add and start') : `<p class="meta">This device holds up to ${CFA.maxUsers} usernames. Remove one in its Settings to add another.</p>`}${fine}</section></div>`;
  }
  /* From the start screen: a username that exists opens its record, a new one gets an empty record. */
  function startAs(raw) {
    const name = CFA.userName(raw), say = t => { const el = document.getElementById('uerr'); if (el) el.textContent = t; };
    if (!name) return say('Enter a username to start.');
    let u = users.find(x => CFA.sameName(x.name, name)), carried = false, kept = true;
    if (!u) {
      const id = freeId();
      if (!id) return say('This device already holds ' + CFA.maxUsers + ' usernames. Remove one in its Settings first.');
      carried = id === '1' && !!progressOf(id);
      u = { id, name };
      kept = saveUsers(users.concat(u));
    }
    enter(u);
    if (!kept) toast('This browser is not saving anything, so the username and your progress will last for this visit only.');
    else if (carried) toast('Your saved progress is now under “' + name + '”.');
  }
  function enter(u) {
    clearTimeout(toastT); document.getElementById('toast').classList.remove('on');   /* a message meant for the last person */
    open(u); applyTheme();
    Object.assign(filters, { learn: '', formulas: '', topic: '', saved: false, hide: false });
    if (location.hash === '#/') render(); else location.hash = '#/';
  }

  function vSettings() {
    const answered = Object.keys(S.day).reduce((s, k) => s + S.day[k][0], 0);
    return '<h1>Settings</h1><form id="sform"><label class="lbl" for="exam">My exam date</label><input type="date" max="9999-12-31" id="exam" value="' + esc(S.exam) + '">' +
      '<p class="meta">The <a href="https://www.cfainstitute.org/programs/cfa-program/dates-fees">February 2027 exam window</a> runs from February 22 to 28. The countdown uses the date you set here.</p>' +
      '<label class="lbl" for="theme">Appearance</label><select id="theme">' + ['auto', 'light', 'dark'].map(x => '<option value="' + x + '"' + (S.theme === x ? ' selected' : '') + '>' + { auto: 'Match my device', light: 'Light', dark: 'Dark' }[x] + '</option>').join('') + '</select></form>' +
      '<h2>Username</h2><form id="nform"><label class="sr" for="rename">Username</label><input type="text" id="rename" maxlength="24" autocomplete="off" autocapitalize="words" spellcheck="false" value="' + esc(user.name) + '">' +
      '<div class="after"><button class="btn ghost" type="submit">Save name</button><button class="btn ghost" type="button" data-act="switchuser">Switch user</button></div></form>' +
      '<p class="meta">Each username keeps its own progress, mistakes and saved formulas on this device. There is no password, so anyone who uses this device can open any username.</p>' +
      '<h2>My progress</h2><p class="meta">' + plural(answered, 'question') + ' answered so far. Progress is stored in this browser only, under this username. To move it to another device, copy or download it here and load it there. Backups include saved formulas and recorded answers. They exclude the active set. Loading replaces this username’s progress on this device.</p>' +
      '<div class="after"><button class="btn ghost" data-act="copyprogress">Copy my progress</button><button class="btn ghost" data-act="export">Download it as a file</button><label class="btn ghost filebtn">Load a progress file<input type="file" id="impfile" accept="application/json,.json"></label></div>' +
      '<label class="lbl" for="pastein">Or paste progress copied on another device</label><textarea id="pastein" rows="3" spellcheck="false" autocomplete="off"></textarea>' +
      '<div class="after"><button class="btn ghost" data-act="pasteprogress">Load pasted progress</button><button class="btn ghost danger" data-act="reset">Erase my progress</button><button class="btn ghost danger" data-act="removeuser">Remove this username</button></div>' +
      '<h2>Without a connection</h2><p class="meta" id="offline">Checking whether the app is saved on this device.</p>' +
      '<h2>About</h2><p class="meta">An independent study tool written for the 2027 CFA Level I curriculum (102 learning modules). Lessons and questions are original summaries and are no substitute for the official curriculum, which you should treat as the final word. Not affiliated with or endorsed by CFA Institute. CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.</p>';
  }

  /* ---------- router ---------- */
  let timerT = 0;
  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/'), a = h[0], b = h[1];
    if (a === 'formulas') return ['formulas', vFormulas()];
    if (a === 'learn') return ['learn', vLearn()];
    if (a === 't' && CFA.topics.some(t => t.id === b)) return ['learn', vTopic(CFA.topics.find(t => t.id === b))];
    if (a === 'm' && CFA.order.includes(b)) return ['learn', vModule(CFA.mods[b])];
    if (a === 'q') return [session && session.kind === 'drill' ? 'mistakes' : session && session.kind === 'mix' ? 'practice' : 'learn', vQuiz()];
    if (a === 'mistakes') return ['mistakes', vMistakes()];
    if (a === 'practice') return ['practice', vPractice()];
    if (a === 'settings') return ['', vSettings()];
    return ['today', vToday()];
  }
  function render(keepScroll) {
    expire();
    const r = user ? route() : ['', vStart()];
    app.classList.toggle('dashboard', r[0] === 'today');
    app.innerHTML = r[1];
    document.body.classList.toggle('nouser', !user);
    document.querySelectorAll('.tabs a').forEach(x => { x.dataset.tab === r[0] ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
    const d = daysLeft(); document.getElementById('days').textContent = d > 0 ? plural(d, 'day') + ' left' : d === 0 ? 'Exam day' : 'Set exam date';
    document.body.classList.toggle('inquiz', location.hash === '#/q' && session && !session.done);
    if (!keepScroll) {
      window.scrollTo(0, 0);
      app.focus({ preventScroll:true });
    }
    practicePreview();
    clearInterval(timerT);
    if (busy() && session.limit) { timerT = setInterval(tick, 1000); tick(); }
    offlineStatus();
  }
  /* Settings says whether the offline copy made by sw.js is in place, so there are no surprises on the train. */
  function offlineStatus() {
    if (!document.getElementById('offline')) return;
    const say = t => { const el = document.getElementById('offline'); if (el) el.textContent = t; };
    const no = 'This browser cannot keep a copy of the app, so it needs a connection here.';
    try {
      if (!('serviceWorker' in navigator) || !window.caches) return say(no);
      Promise.all([navigator.serviceWorker.getRegistration(), caches.keys()]).then(r => {
        say(r[0] && r[0].active && r[1].some(k => k.indexOf('cfa27-') === 0)
          ? 'Saved on this device. The app opens and works without a connection, and your progress stays on this device either way.'
          : 'Not saved on this device yet. That happens by itself a few seconds after the app opens with a connection; come back to this screen to check.');
      }).catch(() => say(no));
    } catch (e) { say(no); }
  }
  function expire() {
    if (!busy() || !session.exam || Date.now() < session.t0 + session.limit * 1000) return false;
    finish(); clearInterval(timerT); toast('Time is up. Your results are ready.');
    return true;
  }
  function tick() {
    if (!busy()) return clearInterval(timerT);
    if (expire()) {
      if (app.querySelector('.quiz,.hero,#pform')) render();
      return;
    }
    const el = document.getElementById('timer');
    const left = Math.ceil(session.limit - (Date.now() - session.t0) / 1000);
    if (el) el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2,'0');
  }

  /* ---------- actions ---------- */
  function pick(i, idk = false) {
    const s = session; if (!s || s.done) return;
    if (!s.exam && s.picks[s.i] != null) return;
    const q = s.qs[s.i];
    s.picks[s.i] = idk ? standIn(q) : i;
    if (idk || s.idk) (s.idk || (s.idk = []))[s.i] = idk;
    if (!s.exam) s.fb[s.i] = record(q, s.picks[s.i], false, idk);
    saveSession(); render(true);
    const fb = document.getElementById('fb');
    if (fb && fb.getBoundingClientRect().top > window.innerHeight * 0.75) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const nx = app.querySelector('[data-act=next]'); if (nx && !s.exam) nx.focus({ preventScroll: true });
  }
  function jump(i) {
    if (!busy() || i < 0 || i >= session.qs.length) return;
    session.i = i; session.review = false;
    saveSession(); render();
  }
  function review() {
    session.review = true;
    saveSession(); render();
  }
  function next() {
    const s = session;
    if (!busy() || s.review || (!s.exam && s.picks[s.i] == null)) return;
    if (s.i + 1 < s.qs.length) return jump(s.i + 1);
    if (s.exam) return review();
    finish(); render();
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); return toast(msg); } catch { /* older browsers */ }
    const t = document.createElement('textarea');
    t.value = text; document.body.appendChild(t); t.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* clipboard permission denied */ }
    t.remove();
    toast(ok ? msg : 'Copy failed. Check your clipboard permissions.');
  }
  function rename(raw) {
    const name = CFA.userName(raw);
    if (!name) return toast('Enter a username.');
    if (name === user.name) return toast('That is already the username.');
    if (nameTaken(name, users, user)) return toast('“' + name + '” is already a username on this device.');
    const renamed = { id: user.id, name }, was = user, kept = saveUsers(users.map(u => u === was ? renamed : u));
    user = renamed; render(true); toast(kept ? 'Username saved.' : 'This browser is not saving anything, so the new username will last for this visit only.');
  }
  function loadProgress(text) {
    let x;
    try { x = JSON.parse(text); } catch { /* invalid file */ }
    if (!CFA.validProgress(x)) return toast('Invalid progress file. Your progress is unchanged.');
    if (!confirm('Replace ' + user.name + '’s study progress, saved formulas and current set on this device with the imported progress?')) return;
    const previous = S;
    S = Object.assign(blank(),x);
    if (!save()) { S = previous; return; }
    session = null; saveSession(); CFA.setCustom(S.custom); applyTheme(); render(); toast('Progress loaded.');
  }
  const acts = {
    quiz: el => startModule(el.dataset.id),
    drill: () => startDrill(),
    drillone: el => startDrill([el.dataset.k]),
    drillset: el => startDrill(JSON.parse(el.dataset.k)),
    mixtopic: el => startMix(10, el.dataset.id, false),
    pick: el => pick(+el.dataset.i),
    idk: () => pick(0, true),
    light: () => startLight(),
    next: next,
    prev: () => jump(session.i - 1),
    review,
    jump: el => jump(Number(el.dataset.i)),
    flag: el => {
      const flags = session.flags || (session.flags = []);
      const on = flags[session.i] = !isFlagged(session.i);
      saveSession(); el.setAttribute('aria-pressed',on);
      el.innerHTML = icon('flag') + (on ? ' Flagged' : ' Flag for review');
    },
    submitset: () => {
      const left = session.qs.length - answered(session);
      if (left && !confirm(`Submit with ${plural(left,'unanswered question')}? Blanks count as incorrect in your score.`)) return;
      finish(); render();
    },
    blanks: () => start('mix','Unanswered questions',session.qs.filter((q,i) => session.picks[i] == null)),
    quick: () => startMix(10,'all',false),
    saveformula: el => {
      const id = el.dataset.id, i = S.saved.indexOf(id);
      if (i < 0) S.saved.push(id); else S.saved.splice(i,1);
      if (!save()) { if (i < 0) S.saved.pop(); else S.saved.splice(i,0,id); return; }
      el.setAttribute('aria-pressed',i < 0);
      el.title = i < 0 ? 'Remove bookmark' : 'Save for review';
      const count = document.getElementById('savecount');
      if (count) {
        count.textContent = S.saved.length;
        if (filters.saved) document.getElementById('formulaRows').innerHTML = formulaRows();
      }
      toast(i < 0 ? 'Saved to Formulas.' : 'Bookmark removed.');
    },
    leave: () => { location.hash = '#/'; },
    useras: el => { const u = users.find(x => x.id === el.dataset.id); if (u) enter(u); },
    switchuser: () => enter(null),
    removeuser: el => {
      if (!el.dataset.armed) {
        el.dataset.armed = '1'; el.textContent = 'Tap again to remove ' + user.name + ' and their progress';
        return void setTimeout(() => { if (el.isConnected) { delete el.dataset.armed; el.textContent = 'Remove this username'; } }, 4000);
      }
      const gone = user, before = users;
      if (!saveUsers(users.filter(u => u !== gone))) { users = before; return toast('This browser could not save the change, so nothing was removed.'); }
      try { localStorage.removeItem(keyFor('state', gone.id)); localStorage.removeItem(keyFor('session', gone.id)); } catch (e) { /* nothing left to remove */ }
      enter(null); toast('Removed ' + gone.name + ' and their progress from this device.');
    },
    copyprompt: () => copy(aiPrompt(), 'Copied. Paste it into your assistant.'),
    copyprogress: () => copy(JSON.stringify(S), 'Copied. Paste it into this app on your other device.'),
    pasteprogress: () => loadProgress(document.getElementById('pastein').value),
    aiimport: () => {
      const r = CFA.parseImport(document.getElementById('aiin').value);
      if (!r || !r.ok.length) return toast(r && r.bad ? 'None of those questions had the expected fields.' : 'That does not look like the JSON the request asks for.');
      r.ok.forEach((x, i) => { x.id = Date.now().toString(36) + i; S.custom.push(x); });
      save(); CFA.setCustom(S.custom); render(true);
      toast('Added ' + plural(r.ok.length, 'question') + (r.bad ? '. Skipped ' + r.bad + ' incomplete ' + (r.bad === 1 ? 'entry.' : 'entries.') : '.'));
    },
    export: () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
      const who = user.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
      a.download = 'cfa-review-progress-' + (who ? who + '-' : '') + ymd(new Date()) + '.json'; document.body.appendChild(a); a.click(); a.remove();
    },
    reset: el => {
      if (!el.dataset.armed) {
        el.dataset.armed = '1'; el.textContent = 'Tap again to erase ' + user.name + '’s progress';
        return void setTimeout(() => { if (el.isConnected) { delete el.dataset.armed; el.textContent = 'Erase my progress'; } }, 4000);
      }
      S = blank(); session = null; save(); saveSession(); CFA.setCustom([]); applyTheme(); render(); toast('Progress erased.');
    }
  };
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    const f = acts[el.dataset.act]; if (!f) return;
    if (el.tagName !== 'A') e.preventDefault();
    if (expire() && location.hash === '#/q') return render();
    f(el);
  });
  app.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'uform') return startAs(document.getElementById('uname').value);
    if (e.target.id === 'nform') return rename(document.getElementById('rename').value);
    if (e.target.id !== 'pform') return;
    const f = new FormData(e.target);
    startMix(Number(f.get('n')), f.get('scope'), f.get('mode') === 'exam');
  });
  app.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'learn') { filters.learn = t.value; document.getElementById('chapterRows').innerHTML = chapterRows(); }
    if (t.id === 'formulas') { filters.formulas = t.value; document.getElementById('formulaRows').innerHTML = formulaRows(); }
  });
  app.addEventListener('change', e => {
    const t = e.target;
    if (t.form?.id === 'pform') practicePreview();
    if (t.id === 'needs-review') app.querySelectorAll('[data-needs="false"]').forEach(el => { el.hidden = t.checked; });
    if (['saved','hide','formula-topic'].includes(t.id)) {
      if (t.id === 'formula-topic') filters.topic = t.value;
      else filters[t.id] = t.checked;
      document.getElementById('formulaRows').innerHTML = formulaRows();
    }
    if (t.id === 'exam' && t.value && t.validity.valid) { S.exam = t.value; save(); render(true); }
    if (t.id === 'theme') { S.theme = t.value; save(); applyTheme(); }
    if (t.id === 'impfile' && t.files[0]) {
      const rd = new FileReader();
      rd.onload = () => loadProgress(rd.result);
      rd.readAsText(t.files[0]); t.value = '';
    }
  });
  document.addEventListener('keydown', e => {
    if (location.hash !== '#/q' || !session || session.done || e.metaKey || e.ctrlKey || e.altKey) return;
    if (expire()) return render();
    if (session.review || e.repeat) return;
    const k = e.key.toLowerCase(), i = 'abc'.indexOf(k) >= 0 ? 'abc'.indexOf(k) : '123'.indexOf(k);
    if (i >= 0 && k.length === 1) pick(i);
    else if (k === 'd') pick(0, true);
    else if (k === 'enter' && session.picks[session.i] != null && !['BUTTON','A','SUMMARY'].includes(document.activeElement.tagName)) next();
  });
  function applyTheme() { if (!user) return; S.theme === 'auto' ? document.documentElement.removeAttribute('data-theme') : document.documentElement.setAttribute('data-theme', S.theme); try { localStorage.setItem('cfa27.theme', S.theme); } catch (e) { /* ignore */ } }

  window.addEventListener('hashchange', () => render());
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && busy() && session.exam) tick();
  });
  applyTheme(); render();
  try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* offline copy unavailable here */ }
})();
