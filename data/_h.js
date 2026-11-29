// Shared helpers for the question banks. Works in the browser and in Node.
(function (g) {
  const T = (g.TRIVIA = []);
  const FAME = [0, 10, 30, 60, 85, 100];

  // List prompt: tiers = { 10: "A; B|alias; C", 30: "...", ... }
  g.L = function (cat, id, q, tiers, opt) {
    const a = {};
    for (const k in tiers) {
      a[k] = tiers[k].split(';').map((s) => s.trim()).filter(Boolean);
    }
    T.push(Object.assign({ cat, id, q, a }, opt || {}));
  };

  // Big prompt: build() returns the same tiers shape, computed on first use.
  g.Lazy = function (cat, id, q, build, opt) {
    T.push(Object.assign({ cat, id, q, build }, opt || {}));
  };

  // Table rows: "Name=alias=alias|POS|2015-2016,2025|fame(1-5)|TAG TAG"
  g.rows = function (text) {
    return text.trim().split('\n').map((line) => {
      const p = line.trim().split('|');
      const years = new Set();
      (p[2] || '').split(',').forEach((r) => {
        if (!r) return;
        const [s, e] = r.split('-').map(Number);
        for (let y = s; y <= (e || s); y++) years.add(y);
      });
      return {
        ans: p[0].split('=').join('|'),
        name: p[0].split('=')[0],
        pos: p[1],
        years,
        f: Number(p[3]),
        tags: new Set((p[4] || '').split(' ').filter(Boolean)),
      };
    });
  };

  // Table prompt: every row passing fn is an answer; tier comes from fame,
  // rebased so the best-known answer in the prompt is always worth 10.
  g.Tb = function (cat, id, q, rws, fn, opt) {
    const hit = rws.filter(fn);
    const min = Math.min.apply(null, hit.map((r) => r.f));
    const a = {};
    hit.forEach((r) => {
      const k = FAME[Math.max(1, r.f - (min - 1))];
      (a[k] = a[k] || []).push(r.ans);
    });
    T.push(Object.assign({ cat, id, q, a, ln: true }, opt || {}));
  };
})(globalThis);
