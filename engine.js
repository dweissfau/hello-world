// Game rules shared by the browser and the data checker: answer matching,
// daily prompt selection, dates. No DOM in here.
(function (g) {
  const EPOCH = '2026-11-28'; // day 1
  const PER_ROUND = 7;
  const SECONDS = 25;

  const MODES = [
    { id: 'jets', name: 'Jets', sub: '2015–2026', cats: ['jets'] },
    { id: 'knicks', name: 'Knicks', sub: '2022–2026', cats: ['knicks'] },
    { id: 'op', name: 'One Piece', sub: 'The anime', cats: ['op'] },
    { id: 'movies', name: 'Movies', sub: 'All of them', cats: ['movies'] },
    { id: 'trio', name: 'Triple Threat', sub: 'Jets · Knicks · One Piece', cats: ['jets', 'knicks', 'op'] },
    { id: 'all', name: 'Everything', sub: 'All four, shuffled', cats: ['jets', 'knicks', 'op', 'movies'] },
  ];
  const CATS = {
    jets: 'Jets', knicks: 'Knicks', op: 'One Piece', movies: 'Movies',
  };
  const TIERS = [
    { pts: 10, name: 'Chalk', emoji: '⬜' },
    { pts: 30, name: 'Solid', emoji: '🟩' },
    { pts: 60, name: 'Sharp', emoji: '🟦' },
    { pts: 85, name: 'Deep Cut', emoji: '🟪' },
    { pts: 100, name: 'Unicorn', emoji: '🟨' },
  ];
  const tierOf = (pts) => TIERS.find((t) => t.pts === pts) || { pts: 0, name: 'Miss', emoji: '⬛' };

  // ---- dates (the day flips at midnight US Eastern) ----
  function today() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
    }).format(new Date());
  }
  const toUTC = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
  const dayNum = (d) => Math.round((toUTC(d) - toUTC(EPOCH)) / 86400000);
  const addDays = (d, n) => new Date(toUTC(d) + n * 86400000).toISOString().slice(0, 10);

  // ---- text matching ----
  function norm(s) {
    return String(s)
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9 ]+/g, ' ')
      .replace(/\b(no mi|fruit)\b\s*$/, '')
      .replace(/^\s*the\s+/, '')
      .replace(/\s+/g, '');
  }
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }

  // Build normalized-key -> {display, pts} for one prompt, including
  // automatic aliases (last names, subtitles, halves of doubled fruit names).
  const SUFFIX = /^(jr|sr|ii|iii|iv|v)$/;
  function index(p) {
    if (p._idx) return p._idx;
    const map = new Map();
    const auto = new Map(); // key -> entry, or null when two answers share it
    const add = (key, e) => { if (key && !map.has(key)) map.set(key, e); };
    const addAuto = (key, e) => {
      if (!key || key.length < 3) return;
      auto.set(key, auto.has(key) && auto.get(key) !== e ? null : e);
    };
    for (const k of Object.keys(p.a)) {
      for (const raw of p.a[k]) {
        const al = raw.split('|');
        const e = { display: al[0], pts: Number(k) };
        al.forEach((a) => add(norm(a), e));
        const main = al[0];
        if (p.ln) {
          const w = main.replace(/[.,]/g, '').split(/\s+/).filter((x) => !SUFFIX.test(x.toLowerCase()));
          if (w.length > 1) {
            addAuto(norm(w[w.length - 1]), e);
            addAuto(norm(w.join(' ')), e);
          }
        }
        if (p.fruit) {
          al.forEach((a) => {
            const w = a.split(/[\s-]+/);
            if (w.length === 2 && w[0].toLowerCase() === w[1].toLowerCase()) addAuto(norm(w[0]), e);
          });
        }
        if (main.includes(':')) main.split(':').forEach((part) => { if (norm(part).length >= 5) addAuto(norm(part), e); });
      }
    }
    auto.forEach((e, key) => { if (e) add(key, e); });
    p._idx = map;
    return map;
  }

  // Returns {display, pts} or null.
  function match(p, typed) {
    const key = norm(typed);
    if (!key) return null;
    const map = index(p);
    if (map.has(key)) return map.get(key);
    const max = key.length >= 10 ? 2 : key.length >= 5 ? 1 : 0;
    if (!max) return null;
    let best = null, bestD = max + 1, tie = false;
    map.forEach((e, k) => {
      if (k.length < 5) return;
      const d = lev(key, k, max);
      if (d < bestD) { best = e; bestD = d; tie = false; }
      else if (d === bestD && best && e !== best) tie = true;
    });
    return best && !tie ? best : null;
  }

  // ---- daily selection ----
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(arr, seed) {
    const a = arr.slice(), r = rng(seed);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // Every mode deals its whole pool out 7 at a time before reshuffling, so a
  // prompt cannot come back until every other prompt in that mode has been used.
  function promptsFor(modeId, day) {
    const mode = MODES.find((m) => m.id === modeId);
    const pool = g.TRIVIA.filter((p) => mode.cats.includes(p.cat)).sort((a, b) => (a.id < b.id ? -1 : 1));
    const perCycle = Math.floor(pool.length / PER_ROUND);
    const n = Math.max(0, dayNum(day));
    const cycle = Math.floor(n / perCycle);
    const slot = n % perCycle;
    const deck = shuffled(pool, hash(modeId + ':' + cycle));
    return deck.slice(slot * PER_ROUND, slot * PER_ROUND + PER_ROUND);
  }

  // A few sample answers for the results screen.
  function samples(p) {
    const pick = (k, n) => (p.a[k] || []).slice(0, n).map((s) => s.split('|')[0]);
    return { common: pick(10, 2), rare: pick(100, 2).length ? pick(100, 2) : pick(85, 2) };
  }

  g.ENGINE = {
    EPOCH, PER_ROUND, SECONDS, MODES, CATS, TIERS, tierOf,
    today, dayNum, addDays, norm, match, promptsFor, samples,
  };
})(globalThis);
