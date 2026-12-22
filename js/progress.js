/* Validate parsed JSON before it can replace a working study record. */
(function (CFA) {
  'use strict';
  const own = (x, key) => Object.prototype.hasOwnProperty.call(x, key);
  const record = x => x !== null && typeof x === 'object' && !Array.isArray(x) && !own(x, '__proto__');
  const mapOf = (x, check) => record(x) && Object.keys(x).every(k => check(k, x[k]));
  const listOf = (x, check) => Array.isArray(x) && x.every(check);
  const text = x => typeof x === 'string' && x.trim().length > 0;
  const count = x => Number.isSafeInteger(x) && x >= 0;
  const choice = x => count(x) && x < 3;
  const known = id => text(id) && own(CFA.mods, id);
  const concept = k => text(k) && k.includes('|') && known(k.split('|')[0]);
  const date = d => text(d) && /^\d{4}-\d{2}-\d{2}$/.test(d) &&
    Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;

  function chapter(id, x) {
    if (!known(id) || !record(x) || (x.r !== undefined && !count(x.r))) return false;
    if (x.n === undefined) return x.best === undefined && x.bestOf === undefined;
    return count(x.n) && x.n > 0 && count(x.last) && listOf(x.bestOf, count) &&
      x.bestOf.length === 2 && x.bestOf[1] > 0 && x.bestOf[0] <= x.bestOf[1] &&
      x.best === x.bestOf[0] / x.bestOf[1];
  }
  function question(q) {
    return record(q) && known(q.mod) && typeof q.c === 'string' && text(q.q) &&
      listOf(q.o, text) && q.o.length === 3 && new Set(q.o).size === 3 && choice(q.a) &&
      (typeof q.e === 'string' || listOf(q.e, text));
  }
  function custom(q) {
    return record(q) && known(q.mod) && (q.id === undefined || text(q.id)) &&
      typeof q.c === 'string' && text(q.q) && typeof q.e === 'string' &&
      text(q.a) && listOf(q.w, text) && q.w.length === 2 && new Set([q.a, ...q.w]).size === 3;
  }

  CFA.validProgress = x => record(x) && x.v === 1 && date(x.exam) &&
    ['auto', 'light', 'dark'].includes(x.theme) && mapOf(x.m, chapter) &&
    mapOf(x.c, (k, c) => concept(k) && record(c) && count(c.ok) && count(c.no) &&
      count(c.streak) && typeof c.open === 'boolean' && count(c.t) &&
      (c.cleared === undefined || count(c.cleared))) &&
    mapOf(x.day, (d, a) => date(d) && listOf(a, count) && a.length === 2 && a[1] <= a[0]) &&
    mapOf(x.seen, (k, a) => text(k) && listOf(a, count) && a.length === 3 && a[2] <= 1) &&
    // An “I don’t know” answer is marked idk and keeps a wrong choice in p, so earlier copies of the app can still read it.
    listOf(x.miss, q => question(q) && count(q.t) && choice(q.p) && q.p !== q.a && (q.idk === undefined || q.idk === 1)) &&
    listOf(x.custom, custom) && (x.saved === undefined || listOf(x.saved, text));

  /* People who share this browser each study under a username. The list is kept apart from the study records:
     [{ id, name }], with ids '1' to '12' and names that differ by more than their capitals. */
  const NAME = 24, USERS = 12;
  CFA.maxUsers = USERS;
  CFA.userName = s => Array.from(String(s == null ? '' : s).replace(/\s+/g, ' ').trim()).slice(0, NAME).join('').trim();
  CFA.sameName = (a, b) => a.toLocaleLowerCase() === b.toLocaleLowerCase();
  CFA.validUsers = x => listOf(x, u => record(u) && typeof u.id === 'string' && /^([1-9]|1[0-2])$/.test(u.id) &&
      text(u.name) && u.name === CFA.userName(u.name)) && x.length <= USERS &&
    new Set(x.map(u => u.id)).size === x.length &&
    new Set(x.map(u => u.name.toLocaleLowerCase())).size === x.length;

  CFA.validSession = s => {
    if (!record(s) || !['module', 'mix', 'drill'].includes(s.kind) || !text(s.title) ||
        typeof s.exam !== 'boolean' || typeof s.done !== 'boolean' || !count(s.t0) ||
        (s.done && !count(s.t1)) || (s.exam ? !count(s.limit) || !s.limit : !!s.limit)) return false;
    if (!listOf(s.qs, q => question(q) && text(q.key) && text(q.src) &&
        (s.kind !== 'module' || q.mod === s.mod))) return false;
    const n = s.qs.length;
    // JSON represents unfilled positions in timed sets as null.
    const slots = (a, check) => Array.isArray(a) && a.length <= n && a.every(v => v === null || check(v));
    return n > 0 && count(s.i) && (s.i < n || (s.i === n && (s.done || s.review === true))) &&
      slots(s.picks, choice) && slots(s.fb, f => record(f) && typeof f.ok === 'boolean' &&
        (f.cleared == null || concept(f.cleared)) && (f.left == null || count(f.left))) &&
      (s.flags === undefined || slots(s.flags, f => typeof f === 'boolean')) &&
      (s.review === undefined || typeof s.review === 'boolean') &&
      (s.light === undefined || s.light === true) &&
      // Where idk is set, the matching pick is the wrong choice that stands in for “I don’t know”.
      (s.idk === undefined || (slots(s.idk, f => typeof f === 'boolean') &&
        s.idk.every((f, i) => !f || (choice(s.picks[i]) && s.picks[i] !== s.qs[i].a))));
  };
})(typeof window !== 'undefined' ? window.CFA : globalThis.CFA);
