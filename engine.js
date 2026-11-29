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
  const ROMAN = { ii: '2', iii: '3', iv: '4', vi: '6', vii: '7', viii: '8', ix: '9' };
  function norm(s) {
    return String(s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9 ]+/g, ' ')
      .replace(/\b(no mi|fruit)\b\s*$/, '')
      .replace(/^\s*the\s+/, '')
      .replace(/\b(part|vol|volume|chapter|episode)\s+(?=\w+\s*$|\w+\s)/g, ' ')
      .replace(/\b(ii|iii|iv|vi|vii|viii|ix)\b/g, (m) => ROMAN[m])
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

  // Answers for a prompt as { points: ["Name|alias", ...] }. Big prompts build
  // theirs on first use. Every prompt ends up with exactly one 100-point gem.
  function answers(p) {
    if (p._a) return p._a;
    const src = p.a || p.build();
    const a = {};
    for (const k of Object.keys(src)) if (src[k].length) a[k] = src[k].slice();
    const top = Math.max.apply(null, Object.keys(a).map(Number));
    const pool = a[100] || a[top];
    const gem = pool[hash(p.id) % pool.length];
    if (a[100]) {
      const rest = a[100].filter((x) => x !== gem);
      if (rest.length) a[85] = (a[85] || []).concat(rest);
    } else if (pool.length > 1) {
      a[top] = pool.filter((x) => x !== gem);
    } else delete a[top];
    a[100] = [gem];
    p._a = a;
    return a;
  }
  function count(p) {
    const a = answers(p);
    return Object.keys(a).reduce((n, k) => n + a[k].length, 0);
  }

  // Build normalized-key -> {display, pts} for one prompt, including
  // automatic aliases (last names, subtitles, halves of doubled fruit names).
  const SUFFIX = /^(jr|sr|ii|iii|iv|v)$/;
  function index(p) {
    if (p._idx) return p._idx;
    const a = answers(p);
    const map = new Map();
    const auto = new Map(); // key -> entry, or null when two answers share it
    const add = (key, e) => { if (key && !map.has(key)) map.set(key, e); };
    const addAuto = (key, e) => {
      if (!key || key.length < 3) return;
      auto.set(key, auto.has(key) && auto.get(key) !== e ? null : e);
    };
    for (const k of Object.keys(a).map(Number).sort((x, y) => x - y)) {
      for (const raw of a[k]) {
        const al = raw.split('|');
        const e = { display: al[0], pts: k };
        al.forEach((x) => add(norm(x), e));
        const main = al[0];
        if (p.ln) {
          const w = main.replace(/[.,]/g, '').split(/\s+/).filter((x) => !SUFFIX.test(x.toLowerCase()));
          if (w.length > 1) {
            addAuto(norm(w[w.length - 1]), e);
            addAuto(norm(w.join(' ')), e);
          }
        }
        if (p.fruit) {
          al.forEach((x) => {
            const w = x.split(/[\s-]+/);
            if (w.length === 2 && w[0].toLowerCase() === w[1].toLowerCase()) addAuto(norm(w[0]), e);
          });
        }
        if (/[:\u2013]| - /.test(main)) {
          main.split(/:|\u2013| - /).forEach((part) => { if (norm(part).length >= 5) addAuto(norm(part), e); });
        }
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
    const max = key.length >= 14 ? 3 : key.length >= 7 ? 2 : key.length >= 5 ? 1 : 0;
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

  // Only a guess that spells an accepted answer or alias exactly.
  function exact(p, typed) {
    const key = norm(typed);
    return (key && index(p).get(key)) || null;
  }

  // "Did you mean" for a guess that is part of a real answer.
  function suggest(p, typed) {
    const key = norm(typed);
    if (key.length < 4) return null;
    let best = null;
    index(p).forEach((e, k) => {
      if (k.includes(key) && (!best || e.pts < best.pts || (e.pts === best.pts && e.display.length < best.display.length))) best = e;
    });
    return best ? best.display : null;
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
  // Each of the 7 slots first picks a category at random (so a mixed mode is
  // an even mix), then takes the next prompt from that category's shuffled
  // deck. A prompt cannot come back in a mode until the rest of its category
  // has been used there.
  const pools = {};
  function poolOf(cat) {
    return pools[cat] || (pools[cat] = g.TRIVIA.filter((p) => p.cat === cat).sort((a, b) => (a.id < b.id ? -1 : 1)));
  }
  function slotCats(mode, n) {
    const r = rng(hash(mode.id + ':day:' + n));
    return Array.from({ length: PER_ROUND }, () => mode.cats[Math.floor(r() * mode.cats.length)]);
  }
  function promptsFor(modeId, day) {
    const mode = MODES.find((m) => m.id === modeId);
    const n = Math.max(0, dayNum(day));
    const used = {};
    mode.cats.forEach((c) => (used[c] = 0));
    for (let d = 0; d < n; d++) slotCats(mode, d).forEach((c) => (used[c] += 1));
    const decks = {};
    const picked = [];
    slotCats(mode, n).forEach((c) => {
      const pool = poolOf(c);
      let at = used[c]++;
      let p;
      do { // never the same prompt twice in one round
        const cycle = Math.floor(at / pool.length);
        const deck = decks[c + cycle] || (decks[c + cycle] = shuffled(pool, hash(modeId + ':' + c + ':' + cycle)));
        p = deck[at % pool.length];
        at += 1;
      } while (picked.includes(p));
      picked.push(p);
    });
    return picked;
  }

  // Display names per tier, for the results screen.
  function listing(p) {
    const a = answers(p);
    return Object.keys(a).map(Number).sort((x, y) => x - y).map((k) => ({ pts: k, names: a[k].map((x) => x.split('|')[0]) }));
  }
  function easiest(p) {
    return answers(p)[10][0].split('|')[0];
  }

  g.ENGINE = {
    EPOCH, PER_ROUND, SECONDS, MODES, CATS, TIERS, tierOf,
    today, dayNum, addDays, norm, match, exact, suggest, promptsFor, answers, count, listing, easiest,
  };
})(globalThis);
