/* CFA Level I review — core: content registry, helpers and the question engine.
   No DOM in this file, so the same code runs in Node for tools/validate.mjs. */
(function (root) {
  'use strict';
  var CFA = { topics: [], mods: {}, order: [] };

  /* ---------- random helper (seedable so tests are repeatable) ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  CFA.R = function (seed) {
    var u = seed == null ? Math.random : rng(seed);
    var R = {
      u: u,
      int: function (a, b) { return a + Math.floor(u() * (b - a + 1)); },
      step: function (a, b, s) { var k = Math.round((b - a) / s); return +(a + s * Math.floor(u() * (k + 1))).toFixed(8); },
      pick: function (x) { return x[Math.floor(u() * x.length)]; },
      bool: function () { return u() < 0.5; },
      shuffle: function (x) {
        x = x.slice();
        for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(u() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; }
        return x;
      },
      sample: function (x, k) { return R.shuffle(x).slice(0, k); }
    };
    return R;
  };

  /* ---------- number formatting ---------- */
  var F = CFA.F = {
    n: function (x, d) {
      d = d == null ? 2 : d;
      if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
      return x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
    },
    pct: function (x, d) { return F.n(x * 100, d) + '%'; },
    usd: function (x, d) { return (x < 0 ? '−$' : '$') + F.n(Math.abs(x), d); }
  };

  /* ---------- finance maths shared by the question generators ---------- */
  var M = CFA.M = {
    pv: function (fv, r, n) { return fv / Math.pow(1 + r, n); },
    fv: function (pv, r, n) { return pv * Math.pow(1 + r, n); },
    /* PV of an ordinary annuity */
    ann: function (pmt, r, n) { return pmt * (1 - Math.pow(1 + r, -n)) / r; },
    /* bond price: c = coupon per period, y = yield per period, n = periods */
    bond: function (c, y, n, fv) { fv = fv == null ? 100 : fv; return c * (1 - Math.pow(1 + y, -n)) / y + fv / Math.pow(1 + y, n); },
    sum: function (a) { return a.reduce(function (s, x) { return s + x; }, 0); },
    mean: function (a) { return M.sum(a) / a.length; },
    /* sample standard deviation unless pop is true */
    sd: function (a, pop) { var m = M.mean(a); return Math.sqrt(M.sum(a.map(function (x) { return (x - m) * (x - m); })) / (a.length - (pop ? 0 : 1))); }
  };

  /* ---------- registry ----------
     A topic file calls CFA.add({ id, name, short, w:[lo,hi], s:session, note, mods:[...] }).
     Module shape (all arrays are positional to keep the content files compact):
       t     title            tag   'new' | 'changed' (2027 curriculum flag)
       gist  one-paragraph idea
       pts   [key idea, ...]
       f     [[name, formula], ...]
       ex    [prompt, step, step, ...]         worked example
       trap  [exam trap, ...]
       qs    [[concept, stem, correct, wrong, wrong, explanation], ...]
       st    [[concept, [true statement, ...], [[false statement, why it is false], ...]], ...]
       gen   [[concept, function (R, F, M) -> { q, a, w:[...], e }], ...]            */
  CFA.add = function (t) {
    t.mods.forEach(function (m, i) {
      m.id = t.id + (i + 1); m.n = i + 1; m.topic = t;
      m.qs = (m.qs || []).map(function (a, j) { return { id: m.id + '.' + (j + 1), mod: m.id, c: a[0], q: a[1], a: a[2], w: [a[3], a[4]], e: a[5], src: 'q' }; });
      m.st = (m.st || []).map(function (a) { return { c: a[0], T: a[1], F: a[2] }; });
      m.gen = (m.gen || []).map(function (a) { return { c: a[0], f: a[1] }; });
      m.cq = [];
      CFA.mods[m.id] = m; CFA.order.push(m.id);
    });
    CFA.topics.push(t);
  };

  /* ---------- question instances ----------
     Every source is turned into the same plain object the UI shows:
     { key, src, mod, c, q, o:[three option texts], a:index of the correct one, e:string|array, ol } */
  function numVal(s) {
    var m = /^([−-])?\s?[$€£¥]?\s?([\d,]+(?:\.\d+)?)\s?(%|x|×|bps|bp|years|year|days|months|shares|units|million|billion)?$/i.exec(String(s).trim());
    return m ? (m[1] ? -1 : 1) * parseFloat(m[2].replace(/,/g, '')) : null;
  }
  /* numeric options are listed in ascending order, as on the exam; anything else is shuffled */
  function arrange(opts, R) {
    var v = opts.map(function (o) { return numVal(o.t); });
    if (!v.every(function (x) { return x !== null; })) {
      /* "Portfolio 1 / Portfolio 2 / Portfolio 3": same words around one number */
      var parts = opts.map(function (o) { return /^(\D*)(\d+(?:\.\d+)?)(\D*)$/.exec(o.t); });
      if (parts.every(function (p) { return p && p[1] === parts[0][1] && p[3] === parts[0][3]; })) v = parts.map(function (p) { return parseFloat(p[2]); });
    }
    if (v.every(function (x) { return x !== null; })) {
      return opts.map(function (o, i) { return [o, v[i]]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; });
    }
    return R.shuffle(opts);
  }
  function inst(base, a, w, R, extra) {
    var opts = arrange([{ t: String(a), ok: 1 }].concat(w.map(function (t) { return { t: String(t), ok: 0 }; })), R);
    var q = { mod: base.mod, c: base.c, q: base.q, o: opts.map(function (o) { return o.t; }), a: -1, e: base.e };
    opts.forEach(function (o, i) { if (o.ok) q.a = i; });
    for (var k in extra) q[k] = extra[k];
    return q;
  }
  function fromQ(q, R) { return inst(q, q.a, q.w, R, { key: q.id, src: q.src || 'q' }); }

  /* statement pools: every draw is a different true/false combination */
  function poolCombos(p) {
    var out = [], i, j, t, f;
    for (t = 0; t < p.T.length; t++) for (i = 0; i < p.F.length; i++) for (j = i + 1; j < p.F.length; j++) out.push(['M', [t], [i, j]]);
    for (f = 0; f < p.F.length; f++) for (i = 0; i < p.T.length; i++) for (j = i + 1; j < p.T.length; j++) out.push(['L', [i, j], [f]]);
    return out;
  }
  function fromPool(m, pi, R, seen, used) {
    var p = m.st[pi];
    var key = function (x) { return 's:' + m.id + ':' + pi + ':' + x[0] + x[1].join('') + '-' + x[2].join(''); };
    var all = poolCombos(p).filter(function (x) { return !(used && used[key(x)]); });
    if (!all.length) return null;
    var fresh = all.filter(function (x) { return !(seen && seen[key(x)]); });
    var x = R.pick(fresh.length ? fresh : all), most = x[0] === 'M';
    var T = x[1].map(function (i) { return p.T[i]; }), Fs = x[2].map(function (i) { return p.F[i]; });
    var e = most
      ? ['Accurate: ' + T[0]].concat(Fs.map(function (f) { return 'Not accurate: “' + f[0] + '” ' + f[1]; }))
      : ['Not accurate: “' + Fs[0][0] + '” ' + Fs[0][1]].concat(T.map(function (t) { return 'Accurate: ' + t; }));
    return inst({ mod: m.id, c: p.c, q: 'Which of the following statements is ' + (most ? 'most' : 'least') + ' accurate?', e: e },
      most ? T[0] : Fs[0][0], most ? Fs.map(function (f) { return f[0]; }) : T, R, { key: key(x), src: 'st' });
  }

  /* numeric generators: new numbers on every draw */
  function fromGen(m, gi, R) {
    var g = m.gen[gi];
    for (var k = 0; k < 60; k++) {
      var x = g.f(R, F, M);
      if (!x) continue;
      var a = String(x.a), w = [];
      x.w.map(String).forEach(function (s) { if (s !== a && w.indexOf(s) < 0) w.push(s); });
      if (w.length < 2 || /NaN|Infinity|undefined/.test(a + w.join(''))) continue;
      w = w.length > 2 ? R.sample(w, 2) : w;
      return inst({ mod: m.id, c: g.c, q: x.q, e: x.e }, a, w, R, { key: 'g:' + m.id + ':' + gi, src: 'gen', ol: Array.isArray(x.e) ? 1 : 0 });
    }
    return null;
  }
  CFA._ = { fromQ: fromQ, fromPool: fromPool, fromGen: fromGen, poolCombos: poolCombos, numVal: numVal };

  /* ---------- building sets of questions ---------- */
  // Two draws with identical wording and options are the same exercise, even after shuffling.
  function exercise(q) { return 'draw:' + JSON.stringify([q.q, q.o.slice().sort()]); }

  /* the chapter quiz: every written question, one new draw from each pool and generator */
  CFA.moduleQuiz = function (id, seen, R) {
    var m = CFA.mods[id], out = [];
    m.qs.concat(m.cq).forEach(function (q) { out.push(fromQ(q, R)); });
    m.st.forEach(function (p, i) { var x = fromPool(m, i, R, seen); if (x) out.push(x); });
    m.gen.forEach(function (g, i) { var x = fromGen(m, i, R); if (x) out.push(x); });
    return R.shuffle(out);
  };

  /* Drill only the missed concept. Prefer a fresh draw and flag a repeat if all
     remaining examples have been seen before. The caller counts source keys in
     used; we also remember the actual exercises there for the duration of the set. */
  CFA.fresh = function (id, c, seen, R, used) {
    var m = CFA.mods[id]; if (!m) return null;
    used = used || {};
    var draws = [], written = [], fallback = null;
    m.gen.forEach(function (g, i) {
      if (g.c !== c) return;
      draws.push(function () {
        for (var k = 0; k < 6; k++) {
          var q = fromGen(m, i, R);
          if (!q || !used[exercise(q)]) return q;
        }
        return null;
      });
    });
    m.st.forEach(function (p, i) {
      if (p.c === c) draws.push(function () { return fromPool(m, i, R, seen, used); });
    });
    m.cq.concat(m.qs).forEach(function (q) {
      if (q.c === c && !used[q.id]) written.push(function () { return fromQ(q, R); });
    });
    var choices = R.shuffle(draws).concat(R.shuffle(written));
    for (var i = 0; i < choices.length; i++) {
      var x = choices[i]();
      if (!x || used[exercise(x)]) continue;
      if (seen && seen[x.key]) { fallback = x; continue; }
      used[exercise(x)] = true;
      return x;
    }
    if (fallback) { fallback.repeat = true; used[exercise(fallback)] = true; }
    return fallback;
  };

  /* a written question whose three choices are all figures is a calculation in disguise */
  function figures(q) { return numVal(q.a) !== null && q.w.every(function (w) { return numVal(w) !== null; }); }
  function pickAny(m, seen, R, used, morePools, light) {
    var c = [];
    m.qs.concat(m.cq).forEach(function (q) {
      if (!used[q.id] && !(light && figures(q))) c.push([seen && seen[q.id] ? 1 : 3, function () { return fromQ(q, R); }]);
    });
    m.st.forEach(function (p, i) {
      var pool = 'pool:' + m.id + ':' + i;
      if (morePools || !used[pool]) c.push([2, function () {
        used[pool] = true;
        return fromPool(m, i, R, seen, used);
      }]);
    });
    /* a light set also leaves the calculation generators out */
    if (!light) m.gen.forEach(function (g, i) { if (!used['g:' + m.id + ':' + i]) c.push([3, function () { return fromGen(m, i, R); }]); });
    while (c.length) {
      var tot = c.reduce(function (s, x) { return s + x[0]; }, 0), r = R.u() * tot, k = 0;
      for (; k < c.length - 1; k++) { r -= c[k][0]; if (r <= 0) break; }
      var x = c.splice(k, 1)[0][1]();
      if (x && !used[exercise(x)]) return x;
    }
    return null;
  }

  /* Rotate through chapters in a topic. Only reuse statement pools once all
     other sources in that topic have had a chance. */
  function drawTopic(t, seen, R, used, light) {
    while (t.mods.length || t.more.length) {
      var list = t.mods.length ? t.mods : t.more;
      var m = list.shift(), q = pickAny(m, seen, R, used, list === t.more, light);
      if (q) {
        list.push(m);
        used[q.key] = used[exercise(q)] = true;
        return q;
      }
    }
    return null;
  }

  /* Apportion by exam weight. If a narrow selection runs out of questions,
     redistribute its unfilled places among the remaining topics.
     opts.light keeps to concept questions: statement sets and written questions that need no arithmetic. */
  CFA.mix = function (n, allow, seen, R, opts) {
    n = Math.floor(n);
    var light = !!(opts && opts.light);
    var ts = CFA.topics.map(function (t) {
      var mods = R.shuffle(t.mods.filter(allow));
      return { mods: mods, more: mods.filter(function (m) { return m.st.length; }), w: (t.w[0] + t.w[1]) / 2 };
    }).filter(function (x) { return x.mods.length; });
    var out = [], used = {};
    while (ts.length && out.length < n) {
      var tot = ts.reduce(function (s, x) { return s + x.w; }, 0), count = n - out.length, left = count;
      ts.forEach(function (x) { x.q = Math.floor(count * x.w / tot); x.rem = count * x.w / tot - x.q; left -= x.q; });
      R.shuffle(ts).sort(function (a, b) { return b.rem - a.rem; }).slice(0, left).forEach(function (x) { x.q++; });
      ts = ts.filter(function (x) {
        for (var i = 0; i < x.q; i++) {
          var q = drawTopic(x, seen, R, used, light);
          if (!q) return false;
          out.push(q);
        }
        return true;
      });
    }
    return out;
  };

  /* ---------- questions imported from an AI assistant ---------- */
  CFA.findMod = function (s) {
    s = String(s || '').trim().toLowerCase();
    if (CFA.order.includes(s)) return s;
    for (var i = 0; i < CFA.order.length; i++) if (CFA.mods[CFA.order[i]].t.toLowerCase() === s) return CFA.order[i];
    return null;
  };
  CFA.parseImport = function (text) {
    var out = { ok: [], bad: 0 }, arr;
    try {
      var s = String(text), a = s.indexOf('['), b = s.lastIndexOf(']');
      arr = JSON.parse(a >= 0 && b > a ? s.slice(a, b + 1) : s);
    } catch (e) { return null; }
    if (!Array.isArray(arr)) return null;
    arr.forEach(function (x) {
      var mod = x && CFA.findMod(x.module), w = x && x.wrong;
      var good = mod && typeof x.q === 'string' && x.q.trim() && typeof x.correct === 'string' && x.correct.trim() &&
        Array.isArray(w) && w.length === 2 && w.every(function (y) { return typeof y === 'string' && y.trim(); }) &&
        new Set([x.correct.trim(), w[0].trim(), w[1].trim()]).size === 3;
      if (!good) { out.bad++; return; }
      out.ok.push({ mod: mod, c: String(x.concept || 'Imported question').trim(), q: x.q.trim(), a: x.correct.trim(), w: [w[0].trim(), w[1].trim()], e: String(x.explain || '').trim() });
    });
    return out;
  };
  CFA.setCustom = function (list) {
    CFA.order.forEach(function (id) { CFA.mods[id].cq = []; });
    (list || []).forEach(function (x, i) {
      var m = CFA.mods[x.mod];
      if (m) m.cq.push({ id: 'ai.' + (x.id || i), mod: x.mod, c: x.c, q: x.q, a: x.a, w: x.w, e: x.e, src: 'ai' });
    });
  };

  root.CFA = CFA;
  if (typeof module !== 'undefined' && module.exports) module.exports = CFA;
})(typeof window !== 'undefined' ? window : globalThis);
