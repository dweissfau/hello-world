// Sanity-check the question banks: node scripts/check-data.js
const path = require('path');
for (const f of ['_h', 'jets', 'knicks', 'onepiece', 'movies']) require(path.join('..', 'data', f + '.js'));
require('../engine.js');
const E = globalThis.ENGINE;
let bad = 0;
const ids = new Set();
const per = {};
for (const p of TRIVIA) {
  if (ids.has(p.id)) { console.log('DUP ID', p.id); bad++; }
  ids.add(p.id);
  per[p.cat] = (per[p.cat] || 0) + 1;
  const seen = new Map();
  let n = 0;
  for (const k in p.a) for (const raw of p.a[k]) {
    n++;
    for (const al of raw.split('|')) {
      const key = E.norm(al);
      if (!key) { console.log('EMPTY', p.id, raw); bad++; }
      if (seen.has(key) && seen.get(key) !== raw) { console.log('CLASH', p.id, JSON.stringify(al), '<>', seen.get(key)); bad++; }
      seen.set(key, raw);
    }
  }
  if (n < 4) { console.log('SMALL', p.id, n); }
  if (!p.a[10]) { console.log('NO 10-TIER', p.id); bad++; }
}
console.log('prompts per category:', per, 'total', TRIVIA.length);
process.exit(bad ? 1 : 0);
