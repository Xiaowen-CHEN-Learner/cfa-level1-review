/* CFA Level I review — screens, saved progress and the mistake notebook */
(function () {
  'use strict';
  const CFA = window.CFA, R = CFA.R();
  const KEY = 'cfa27.state', SKEY = 'cfa27.session', CLEAR = 2;
  const app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* light markup used in the content files: **bold**, ==highlight==, _{sub}, ^{sup} */
  const mk = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const pct = x => Math.round(x * 100) + '%';

  /* ---------- saved progress (this browser only) ---------- */
  const blank = () => ({ v: 1, exam: '2027-02-22', theme: 'auto', m: {}, c: {}, seen: {}, miss: [], custom: [], day: {} });
  let S = load();
  function load() {
    try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.v === 1) return Object.assign(blank(), x); } catch (e) { /* first visit */ }
    return blank();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Progress could not be saved in this browser.'); }
  }
  CFA.setCustom(S.custom);

  let session = null;
  try { session = JSON.parse(localStorage.getItem(SKEY)); } catch (e) { session = null; }
  const saveSession = () => { try { session ? localStorage.setItem(SKEY, JSON.stringify(session)) : localStorage.removeItem(SKEY); } catch (e) { /* ignore */ } };

  const daysLeft = () => Math.max(0, Math.round((new Date(S.exam + 'T00:00:00') - new Date(ymd(new Date()) + 'T00:00:00')) / 864e5));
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
  function record(q, pick) {
    const ok = pick === q.a, now = Date.now(), d = ymd(new Date()), key = q.mod + '|' + q.c, out = { ok: ok, cleared: null, left: null };
    const dd = S.day[d] || (S.day[d] = [0, 0]); dd[0]++; if (ok) dd[1]++;
    if (q.key && q.src !== 'gen') S.seen[q.key] = [((S.seen[q.key] || [0])[0]) + 1, now, ok ? 1 : 0];
    const keys = q.credit && q.credit !== key ? [key, q.credit] : [key];
    keys.forEach((k, i) => {
      const c = concept(k);
      if (ok) {
        if (i === 0) c.ok++;
        c.streak++;
        if (c.open) { if (c.streak >= CLEAR) { c.open = false; c.cleared = now; out.cleared = k; } else out.left = CLEAR - c.streak; }
      } else {
        c.streak = 0;
        if (i === 0) { c.no++; c.open = true; c.t = now; delete c.cleared; }
      }
    });
    if (!ok) {
      S.miss.unshift({ t: now, mod: q.mod, c: q.c, q: q.q, o: q.o, p: pick, a: q.a, e: q.e, ol: q.ol ? 1 : 0, src: q.src });
      if (S.miss.length > 250) S.miss.length = 250;
    }
    save();
    return out;
  }

  /* ---------- starting sets of questions ---------- */
  function start(kind, title, qs, extra) {
    if (!qs.length) { toast('No questions are available for that choice yet.'); return; }
    session = Object.assign({ kind: kind, title: title, qs: qs, i: 0, picks: [], fb: [], t0: Date.now(), exam: false, done: false }, extra || {});
    saveSession(); location.hash = '#/q'; render();
  }
  function startModule(id) { start('module', CFA.mods[id].t, CFA.moduleQuiz(id, S.seen, R), { mod: id }); }
  /* new questions on the concepts the candidate got wrong */
  function startDrill(only) {
    /* the six weakest concepts, two new questions each (three when there are only a few), so a set can clear them */
    const weak = weakList(only).slice(0, 6), used = {}, qs = [], per = weak.length <= 3 ? 3 : 2;
    for (let round = 0; round < per; round++) weak.forEach(w => {
      const x = CFA.fresh(w.mod, w.c, S.seen, R, used);
      if (!x) return;
      used[x.key] = (used[x.key] || 0) + 1; x.credit = w.k; qs.push(x);
    });
    if (!qs.length) { toast('Nothing to practice yet. Missed questions will show up here.'); return; }
    start('drill', 'New questions on your weak spots', qs);
  }
  function startMix(n, scope, exam) {
    const allow = scope === 'all' ? () => true : scope === 'studied' ? m => done(m.id) || !!modStat(m.id).r : m => m.topic.id === scope;
    const qs = R.shuffle(CFA.mix(n, allow, S.seen, R));
    if (!qs.length) { toast(scope === 'studied' ? 'Open a chapter first, or choose all chapters.' : 'No questions are available for that choice yet.'); return; }
    start('mix', exam ? 'Timed practice' : 'Mixed practice', qs, { exam: !!exam, limit: exam ? qs.length * 90 : 0 });
  }
  function score() {
    let ok = 0; session.qs.forEach((q, i) => { if (session.picks[i] === q.a) ok++; });
    return { ok: ok, n: session.qs.length };
  }
  function finish() {
    const s = session; if (!s || s.done) return;
    s.done = true; s.t1 = Date.now();
    if (s.exam) s.qs.forEach((q, i) => { if (s.picks[i] != null) record(q, s.picks[i]); });
    if (s.kind === 'module') {
      const st = S.m[s.mod] || (S.m[s.mod] = {}), sc = score();
      st.n = (st.n || 0) + 1; st.last = Date.now();
      if (st.best == null || sc.ok / sc.n > st.best) { st.best = sc.ok / sc.n; st.bestOf = [sc.ok, sc.n]; }
      save();
    }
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
  const tagText = { 'new': 'New in 2027', changed: 'Revised for 2027' };
  /* a question shown after the fact, with the candidate's pick marked */
  function reviewed(q, pick) {
    return '<div class="stem">' + mk(q.q) + '</div><ul class="ropts">' + q.o.map((o, i) =>
      '<li class="' + (i === q.a ? 'ok' : i === pick ? 'no' : '') + '"><span class="bub">' + 'ABC'[i] + '</span><span>' + mk(o) +
      (i === q.a ? ' <em>correct answer</em>' : i === pick ? ' <em>your answer</em>' : '') + '</span></li>').join('') + '</ul>' + explain(q);
  }
  function statusOf(m) {
    const st = modStat(m.id);
    if (st.n) return '<span class="st done">Best ' + st.bestOf[0] + ' of ' + st.bestOf[1] + '</span>';
    if (st.r) return '<span class="st read">Lesson read</span>';
    return '<span class="st">Not started</span>';
  }

  /* ---------- screens ---------- */
  function vToday() {
    const d = daysLeft(), next = CFA.order.find(id => !done(id)), weak = weakList(), left = CFA.order.filter(id => !done(id)).length;
    const td = S.day[ymd(new Date())];
    let h = '';
    if (session && !session.done) h += '<a class="strip" href="#/q"><span><b>Unfinished set:</b> ' + esc(session.title) + ', question ' + (session.i + 1) + ' of ' + session.qs.length + '</span><span class="go">Resume</span></a>';
    if (next) {
      const m = CFA.mods[next];
      h += '<section class="hero"><h1>' + esc(m.t) + '</h1><p class="meta">Your next chapter: ' + esc(m.topic.name) + ', module ' + m.n + ' of ' + m.topic.mods.length + '</p>' +
        '<a class="btn" href="#/m/' + m.id + '">' + (modStat(m.id).r ? 'Continue this chapter' : 'Start this chapter') + '</a></section>';
    } else h += '<section class="hero"><h1>Every chapter is done</h1><p class="meta">Use mixed practice and your mistake notebook until exam day.</p><a class="btn" href="#/practice">Start mixed practice</a></section>';
    h += weak.length
      ? '<section class="redpen"><p><b>' + plural(weak.length, 'weak spot') + '</b> in your mistake notebook. Each one clears after ' + CLEAR + ' correct answers in a row on new questions.</p><button class="btn red" data-act="drill">Practice new questions on ' + (weak.length > 6 ? 'the 6 weakest' : 'them') + '</button></section>'
      : '';
    const study = Math.max(1, d - 14), per = left / study;
    h += '<p class="plan">' + (d ? '<b>' + plural(d, 'day') + '</b> until the exam window opens. ' : 'The exam window is open. ') +
      (left ? plural(left, 'chapter') + ' left' + (d > 14 ? ': about ' + (per <= 1 ? 'one' : (Math.ceil(per * 2) / 2)) + ' a day leaves the last two weeks for mixed practice.' : '.') : '') +
      (td ? ' Today: ' + td[0] + ' answered, ' + td[1] + ' right.' : '') + '</p>';
    h += '<h2>Progress by topic</h2>' + ledger() + '<p class="meta fine">An independent study aid, not affiliated with or endorsed by CFA Institute.</p>';
    return h;
  }
  function ledger() {
    const all = { ok: 0, no: 0 };
    Object.keys(S.c).forEach(k => { if (CFA.mods[k.split('|')[0]]) { all.ok += S.c[k].ok; all.no += S.c[k].no; } });
    return '<table class="ledger"><thead><tr><th scope="col">Topic</th><th scope="col">Exam weight</th><th scope="col">Done</th><th scope="col">Right</th></tr></thead><tbody>' +
      CFA.topics.map(t => { const s = topicStat(t); return '<tr><th scope="row"><a href="#/t/' + t.id + '">' + esc(t.name) + '</a></th><td>' + t.w[0] + '–' + t.w[1] + '%</td><td>' + s.done + '/' + s.total + '</td><td>' + (s.acc == null ? '–' : pct(s.acc)) + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><th scope="row">Whole exam</th><td>100%</td><td>' + CFA.order.filter(done).length + '/' + CFA.order.length + '</td><td>' + (all.ok + all.no ? pct(all.ok / (all.ok + all.no)) : '–') + '</td></tr></tfoot></table>';
  }
  function vLearn() {
    return '<h1>Chapters</h1><p class="meta">The 2027 Level I curriculum: ' + CFA.topics.length + ' topics, ' + CFA.order.length + ' learning modules. Each chapter is a short lesson followed by questions.</p><ul class="rows">' +
      CFA.topics.map(t => { const s = topicStat(t); return '<li><a href="#/t/' + t.id + '"><span class="rmain"><b>' + esc(t.name) + '</b><small>' + t.w[0] + '–' + t.w[1] + '% of the exam, session ' + t.s + '</small></span><span class="rside">' + s.done + '/' + s.total + '<i class="meter"><i style="width:' + (100 * s.done / s.total) + '%"></i></i></span></a></li>'; }).join('') + '</ul>';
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
    if (!st.r) { st.r = Date.now(); save(); }
    const nq = m.qs.length + m.cq.length + m.st.length + m.gen.length;
    let h = '<article class="lesson"><p class="crumb"><a href="#/t/' + m.topic.id + '">' + esc(m.topic.name) + '</a>, module ' + m.n + ' of ' + m.topic.mods.length + (m.tag ? ' <span class="tag">' + tagText[m.tag] + '</span>' : '') + '</p>' +
      '<h1>' + esc(m.t) + '</h1><p class="gist">' + mk(m.gist) + '</p>' +
      '<h2>Key ideas</h2><ul class="pts">' + m.pts.map(p => '<li>' + mk(p) + '</li>').join('') + '</ul>';
    if (m.f && m.f.length) h += '<h2>' + esc(m.fh || 'Formulas') + '</h2><dl class="formulas">' + m.f.map(f => '<div><dt>' + mk(f[0]) + '</dt><dd>' + mk(f[1]) + '</dd></div>').join('') + '</dl>';
    if (m.ex) h += '<h2>Worked example</h2><div class="ex"><p>' + mk(m.ex[0]) + '</p><details><summary>Show the solution step by step</summary><ol class="steps">' + m.ex.slice(1).map(x => '<li>' + mk(x) + '</li>').join('') + '</ol></details></div>';
    if (m.trap && m.trap.length) h += '<h2>Exam traps</h2><ul class="traps">' + m.trap.map(p => '<li>' + mk(p) + '</li>').join('') + '</ul>';
    h += '</article><div class="cta"><button class="btn" data-act="quiz" data-id="' + m.id + '">' + (st.n ? 'Answer a new set of questions' : 'Answer the questions') + '</button>' +
      '<p class="meta">' + nq + ' questions' + (m.gen.length || m.st.length ? ', with new numbers and statements each time' : '') + '. ' + (st.n ? 'Best so far: ' + st.bestOf[0] + ' of ' + st.bestOf[1] + '.' : 'Anything you miss goes into your mistake notebook.') + '</p></div>' +
      '<nav class="pager">' + (prev ? '<a href="#/m/' + prev + '">Previous chapter</a>' : '<span></span>') + (nx ? '<a href="#/m/' + nx + '">Next chapter</a>' : '<span></span>') + '</nav>';
    return h;
  }

  function vQuiz() {
    const s = session;
    if (!s) return '<h1>No questions in progress</h1><p class="meta">Start from a chapter, your mistake notebook or mixed practice.</p><a class="btn" href="#/">Go to today</a>';
    if (s.done || s.i >= s.qs.length) { if (!s.done) finish(); return vResults(); }
    const q = s.qs[s.i], pick = s.picks[s.i], shown = !s.exam && pick != null, m = CFA.mods[q.mod], fb = s.fb[s.i] || {};
    let h = '<div class="quiz"><div class="qhead"><button class="link" data-act="leave">Leave</button><span class="count">Question ' + (s.i + 1) + ' of ' + s.qs.length + '</span>' +
      (s.limit ? '<span class="timer" id="timer"></span>' : '<span></span>') + '</div><div class="bar"><i style="width:' + (100 * s.i / s.qs.length) + '%"></i></div>';
    if (!s.exam && m) h += '<p class="qfrom">' + where(m) + ', ' + esc(m.t) + '</p>';
    h += '<div class="stem">' + mk(q.q) + '</div><div class="opts">' + q.o.map((o, i) => {
      let c = 'opt';
      if (shown) c += i === q.a ? ' ok' : i === pick ? ' no' : ' dim'; else if (pick === i) c += ' sel';
      return '<button class="' + c + '" data-act="pick" data-i="' + i + '"' + (shown ? ' disabled' : '') + '><span class="bub">' + 'ABC'[i] + '</span><span class="otext">' + mk(o) + '</span></button>';
    }).join('') + '</div>';
    if (shown) {
      const ok = pick === q.a;
      h += '<div class="fb ' + (ok ? 'ok' : 'no') + '" id="fb"><p class="verdict">' + (ok ? 'Correct.' : 'Not quite. The answer is ' + 'ABC'[q.a] + '.') + '</p>' + explain(q) +
        '<p class="filed">' + (ok
          ? (fb.cleared ? 'Weak spot cleared: ' + esc(fb.cleared.slice(fb.cleared.indexOf('|') + 1)) + '.' : fb.left ? plural(fb.left, 'more correct answer') + ' in a row clears this weak spot.' : '')
          : 'Filed in your mistake notebook under “' + esc(q.c) + '”.') + '</p></div>';
    }
    h += '<div class="qfoot"><button class="btn" data-act="next"' + (pick == null ? ' disabled' : '') + '>' + (s.i + 1 < s.qs.length ? 'Next question' : 'See my results') + '</button>' +
      (s.exam ? '<button class="link" data-act="skip">Skip</button>' : '') + '</div></div>';
    return h;
  }
  function vResults() {
    const s = session, sc = score(), missed = [], seenK = {};
    s.qs.forEach((q, i) => { const k = q.mod + '|' + q.c; if (s.picks[i] !== q.a && !seenK[k]) { seenK[k] = 1; missed.push(k); } });
    const openMissed = missed.filter(k => S.c[k] && S.c[k].open), nx = s.kind === 'module' ? CFA.order[CFA.order.indexOf(s.mod) + 1] : null;
    const mins = Math.max(1, Math.round(((s.t1 || Date.now()) - s.t0) / 60000));
    let h = '<div class="results"><h1>' + sc.ok + ' of ' + sc.n + ' correct</h1><p class="meta">' + esc(s.title) + ', ' + plural(mins, 'minute') + '.' +
      (s.exam ? ' Pace: ' + Math.round(((s.t1 || Date.now()) - s.t0) / 1000 / sc.n) + ' seconds a question; the exam allows 90.' : '') + '</p>';
    if (openMissed.length) h += '<section class="redpen"><p><b>' + plural(openMissed.length, 'weak spot') + '</b> from this set: ' + openMissed.map(k => esc(k.slice(k.indexOf('|') + 1))).join(', ') + '.</p><button class="btn red" data-act="drillset" data-k="' + esc(JSON.stringify(openMissed)) + '">Practice new questions on these</button></section>';
    else h += '<p class="allgood">Nothing new for the mistake notebook.</p>';
    h += '<div class="after">' + (nx ? '<a class="btn" href="#/m/' + nx + '" data-act="endset">Go to the next chapter</a>' : '') +
      (s.kind === 'module' ? '<button class="btn ghost" data-act="quiz" data-id="' + s.mod + '">Try a new set on this chapter</button>' : '') +
      '<a class="btn ghost" href="#/" data-act="endset">Back to today</a></div>';
    h += '<h2>Review</h2><div class="review">' + s.qs.map((q, i) => {
      const p = s.picks[i], ok = p === q.a;
      return '<details' + (ok ? '' : ' class="no"') + '><summary><span class="mark">' + (ok ? '✓' : p == null ? '–' : '✗') + '</span><span>' + (i + 1) + '. ' + esc(q.q.replace(/\n/g, ' ').slice(0, 90)) + (q.q.length > 90 ? '…' : '') + '</span></summary>' + reviewed(q, p) + '</details>';
    }).join('') + '</div></div>';
    return h;
  }

  function vMistakes() {
    const weak = weakList(), cleared = Object.keys(S.c).filter(k => !S.c[k].open && S.c[k].cleared).length;
    let h = '<div class="notebook"><h1>Mistake notebook</h1><p class="lead">Every question you miss is filed here by concept. Practising gives you <b>new</b> questions on the same concept: new numbers, new statements, or a question you have not seen. ' + CLEAR + ' correct answers in a row clears a weak spot.</p>';
    if (!weak.length) h += '<p class="empty">' + (cleared ? 'No open weak spots. ' + plural(cleared, 'concept') + ' cleared so far.' : 'Nothing here yet. Answer the questions at the end of a chapter and the ones you miss will be collected on this page.') + '</p>';
    else {
      h += '<button class="btn red" data-act="drill">Practice new questions on ' + (weak.length === 1 ? 'this weak spot' : weak.length > 6 ? 'your 6 weakest spots' : 'these ' + weak.length + ' weak spots') + '</button>';
      CFA.topics.forEach(t => {
        const mine = weak.filter(w => CFA.mods[w.mod].topic === t); if (!mine.length) return;
        h += '<h2>' + esc(t.name) + '</h2><ul class="weak">' + mine.map(w => {
          const m = CFA.mods[w.mod], qs = S.miss.filter(x => x.mod === w.mod && x.c === w.c).slice(0, 3);
          return '<li><details><summary><span class="wname">' + esc(w.c) + '</span><span class="wmeta">' + where(m) + ', missed ' + (w.s.no === 1 ? 'once' : w.s.no + ' times') +
            '<span class="ticks" aria-label="' + w.s.streak + ' of ' + CLEAR + ' correct answers towards clearing">' + [0, 1].map(i => '<i' + (i < w.s.streak ? ' class="on"' : '') + '></i>').join('') + '</span></span></summary>' +
            '<div class="wbody">' + qs.map(x => reviewed(x, x.p)).join('<hr>') + '<p><button class="btn ghost" data-act="drillone" data-k="' + esc(w.k) + '">New questions on this concept</button> <a href="#/m/' + m.id + '">Reread the lesson</a></p></div></details></li>';
        }).join('') + '</ul>';
      });
    }
    if (weak.length) h += '<h2>More questions from an AI assistant</h2><p class="lead">The app writes new questions itself. For extra variety, copy this request into Claude or another assistant, then paste its answer below. The questions are added to your chapters and to this notebook’s practice sets.</p>' +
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
      'Questions I recently got wrong, for calibration only:'], ex.map((x, i) => (i + 1) + '. ' + x.q.replace(/\n/g, ' ') + ' (I chose: ' + x.o[x.p] + '. Correct: ' + x.o[x.a] + ')'), ['',
      'Reply with ONLY a JSON array and no other text, in exactly this shape:',
      '[{"module":"<module id exactly as listed, e.g. qm3>","concept":"<concept name exactly as listed>","q":"<question>","correct":"<correct choice>","wrong":["<wrong choice>","<wrong choice>"],"explain":"<step-by-step explanation>"}]']).join('\n');
  }

  function vPractice() {
    const studied = CFA.order.filter(id => done(id) || modStat(id).r).length;
    const radio = (name, val, label, on) => '<label class="chip"><input type="radio" name="' + name + '" value="' + val + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>';
    return '<h1>Mixed practice</h1><p class="meta">Questions are drawn from across the chapters in proportion to the exam weights. Misses go to your mistake notebook.</p><form id="pform">' +
      '<fieldset><legend>How many questions</legend><div class="chips">' + radio('n', 10, '10', true) + radio('n', 30, '30') + radio('n', 90, '90, one exam session') + '</div></fieldset>' +
      '<fieldset><legend>From which chapters</legend><div class="chips">' + radio('scope', 'studied', 'Chapters I have opened (' + studied + ')', studied > 0) + radio('scope', 'all', 'All ' + CFA.order.length + ' chapters', studied === 0) + '</div>' +
      '<label class="lbl" for="ptopic">or one topic</label><select id="ptopic"><option value="">Any topic</option>' + CFA.topics.map(t => '<option value="' + t.id + '">' + esc(t.name) + '</option>').join('') + '</select></fieldset>' +
      '<fieldset><legend>How to answer</legend><div class="chips">' + radio('mode', 'study', 'Explain each answer as I go', true) + radio('mode', 'exam', 'Exam conditions: 90 seconds a question, answers at the end') + '</div></fieldset>' +
      '<button class="btn" type="submit">Start</button></form>';
  }

  function vSettings() {
    const answered = Object.keys(S.day).reduce((s, k) => s + S.day[k][0], 0);
    return '<h1>Settings</h1><form id="sform"><label class="lbl" for="exam">My exam date</label><input type="date" id="exam" value="' + esc(S.exam) + '">' +
      '<p class="meta">The February 2027 Level I window runs from 22 to 28 February. Set the day of your own appointment.</p>' +
      '<label class="lbl" for="theme">Appearance</label><select id="theme">' + ['auto', 'light', 'dark'].map(x => '<option value="' + x + '"' + (S.theme === x ? ' selected' : '') + '>' + { auto: 'Match my device', light: 'Light', dark: 'Dark' }[x] + '</option>').join('') + '</select></form>' +
      '<h2>My progress</h2><p class="meta">' + plural(answered, 'question') + ' answered so far. Progress is stored in this browser only. To move it to another device, copy or download it here and load it there. Loading replaces what is on this device.</p>' +
      '<div class="after"><button class="btn ghost" data-act="copyprogress">Copy my progress</button><button class="btn ghost" data-act="export">Download it as a file</button><label class="btn ghost filebtn">Load a progress file<input type="file" id="impfile" accept="application/json,.json"></label></div>' +
      '<label class="lbl" for="pastein">Or paste progress copied on another device</label><textarea id="pastein" rows="3" spellcheck="false" autocomplete="off"></textarea>' +
      '<div class="after"><button class="btn ghost" data-act="pasteprogress">Load pasted progress</button><button class="btn ghost danger" data-act="reset">Erase my progress</button></div>' +
      '<h2>Without a connection</h2><p class="meta" id="offline">Checking whether the app is saved on this device.</p>' +
      '<h2>About</h2><p class="meta">An independent study tool written for the 2027 CFA Level I curriculum (102 learning modules). Lessons and questions are original summaries and are no substitute for the official curriculum, which you should treat as the final word. Not affiliated with or endorsed by CFA Institute. CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.</p>';
  }

  /* ---------- router ---------- */
  let timerT = 0;
  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/'), a = h[0], b = h[1];
    if (a === 'learn') return ['learn', vLearn()];
    if (a === 't' && CFA.topics.some(t => t.id === b)) return ['learn', vTopic(CFA.topics.find(t => t.id === b))];
    if (a === 'm' && CFA.mods[b]) return ['learn', vModule(CFA.mods[b])];
    if (a === 'q') return [session && session.kind === 'drill' ? 'mistakes' : session && session.kind === 'mix' ? 'practice' : 'learn', vQuiz()];
    if (a === 'mistakes') return ['mistakes', vMistakes()];
    if (a === 'practice') return ['practice', vPractice()];
    if (a === 'settings') return ['', vSettings()];
    return ['today', vToday()];
  }
  function render(keepScroll) {
    const r = route();
    app.innerHTML = r[1];
    document.querySelectorAll('.tabs a').forEach(x => { x.dataset.tab === r[0] ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
    const d = daysLeft(); document.getElementById('days').textContent = d ? plural(d, 'day') + ' left' : 'Exam window';
    document.body.classList.toggle('inquiz', location.hash.indexOf('#/q') === 0 && session && !session.done);
    if (!keepScroll) window.scrollTo(0, 0);
    clearInterval(timerT);
    if (session && session.limit && !session.done && location.hash.indexOf('#/q') === 0) { tick(); timerT = setInterval(tick, 1000); }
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
  function tick() {
    const el = document.getElementById('timer'); if (!session || session.done) return clearInterval(timerT);
    const left = Math.round(session.limit - (Date.now() - session.t0) / 1000);
    if (left <= 0) { clearInterval(timerT); finish(); toast('Time is up.'); return render(); }
    if (el) el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  }

  /* ---------- actions ---------- */
  function pick(i) {
    const s = session; if (!s || s.done) return;
    if (!s.exam && s.picks[s.i] != null) return;
    s.picks[s.i] = i;
    if (!s.exam) s.fb[s.i] = record(s.qs[s.i], i);
    saveSession(); render(true);
    const fb = document.getElementById('fb');
    if (fb && fb.getBoundingClientRect().top > window.innerHeight * 0.75) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const nx = app.querySelector('[data-act=next]'); if (nx && !s.exam) nx.focus({ preventScroll: true });
  }
  function next() {
    const s = session; if (!s) return;
    s.i++; if (s.i >= s.qs.length) finish();
    saveSession(); render();
  }
  function copy(text, msg) {
    const fallback = () => { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) { /* ignore */ } t.remove(); };
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text).catch(fallback) : Promise.resolve(fallback())).then(() => toast(msg));
  }
  function loadProgress(text) {
    let x = null;
    try { x = JSON.parse(text); } catch (e) { /* not JSON */ }
    if (!x || x.v !== 1 || !x.c || !x.m) return toast('That is not progress saved from this app.');
    S = Object.assign(blank(), x); session = null; save(); saveSession(); CFA.setCustom(S.custom); applyTheme(); render(); toast('Progress loaded.');
  }
  const acts = {
    quiz: el => startModule(el.dataset.id),
    drill: () => startDrill(),
    drillone: el => startDrill([el.dataset.k]),
    drillset: el => startDrill(JSON.parse(el.dataset.k)),
    mixtopic: el => startMix(10, el.dataset.id, false),
    pick: el => pick(+el.dataset.i),
    next: next,
    skip: next,
    leave: () => { location.hash = '#/'; },
    endset: () => { session = null; saveSession(); },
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
      a.download = 'cfa-review-progress-' + ymd(new Date()) + '.json'; document.body.appendChild(a); a.click(); a.remove();
    },
    reset: el => {
      if (!el.dataset.armed) {
        el.dataset.armed = '1'; el.textContent = 'Tap again to erase everything';
        return void setTimeout(() => { if (el.isConnected) { delete el.dataset.armed; el.textContent = 'Erase my progress'; } }, 4000);
      }
      S = blank(); session = null; save(); saveSession(); CFA.setCustom([]); applyTheme(); render(); toast('Progress erased.');
    }
  };
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    const f = acts[el.dataset.act]; if (!f) return;
    if (el.tagName !== 'A') e.preventDefault();
    f(el);
  });
  app.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id !== 'pform') return;
    const f = new FormData(e.target), topic = document.getElementById('ptopic').value;
    startMix(+f.get('n'), topic || f.get('scope'), f.get('mode') === 'exam');
  });
  app.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'exam' && t.value) { S.exam = t.value; save(); render(true); }
    if (t.id === 'theme') { S.theme = t.value; save(); applyTheme(); }
    if (t.id === 'impfile' && t.files[0]) {
      const rd = new FileReader();
      rd.onload = () => loadProgress(rd.result);
      rd.readAsText(t.files[0]);
    }
  });
  document.addEventListener('keydown', e => {
    if (location.hash.indexOf('#/q') !== 0 || !session || session.done || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase(), i = 'abc'.indexOf(k) >= 0 ? 'abc'.indexOf(k) : '123'.indexOf(k);
    if (i >= 0 && k.length === 1) pick(i);
    else if (k === 'enter' && session.picks[session.i] != null && document.activeElement.tagName !== 'BUTTON') next();
  });
  function applyTheme() { S.theme === 'auto' ? document.documentElement.removeAttribute('data-theme') : document.documentElement.setAttribute('data-theme', S.theme); try { localStorage.setItem('cfa27.theme', S.theme); } catch (e) { /* ignore */ } }

  window.addEventListener('hashchange', () => render());
  applyTheme(); render();
  try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* offline copy unavailable here */ }
})();
