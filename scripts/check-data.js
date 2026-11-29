// Sanity-check the question banks: node scripts/check-data.js
const path = require('path');
for (const f of ['_h', 'jets-db', 'jets', 'knicks', 'onepiece', 'movies-db', 'movies', '_cap']) require(path.join('..', 'data', f + '.js'));
require('../engine.js');
const E = globalThis.ENGINE;
let bad = 0;
const ids = new Set();
const per = {};
const sizes = [];
for (const p of TRIVIA) {
  if (ids.has(p.id)) { console.log('DUP ID', p.id); bad++; }
  ids.add(p.id);
  per[p.cat] = (per[p.cat] || 0) + 1;
  const a = E.answers(p);
  const n = E.count(p);
  sizes.push([n, p.id]);
  if (!a[10] || !a[10].length) { console.log('NO 10-TIER', p.id); bad++; }
  if (a[100].length !== 1) { console.log('GEM COUNT', p.id); bad++; }
  if (n < 10) { console.log('SMALL', p.id, n); bad++; }
  if (p.build) continue; // generated sets are checked for size only
  const seen = new Map();
  for (const k in a) for (const raw of a[k]) for (const al of raw.split('|')) {
    const key = E.norm(al);
    if (!key) { console.log('EMPTY', p.id, raw); bad++; }
    if (seen.has(key) && seen.get(key) !== raw) { console.log('CLASH', p.id, JSON.stringify(al), '<>', seen.get(key)); bad++; }
    seen.set(key, raw);
  }
}
sizes.sort((x, y) => x[0] - y[0]);
console.log('largest:', sizes.slice(-6).map((x) => x[1] + '=' + x[0]).join(' '));
console.log('smallest:', sizes.slice(0, 12).map((x) => x[1] + '=' + x[0]).join(' '));
console.log('median answers per prompt:', sizes[Math.floor(sizes.length / 2)][0]);
console.log('prompts per category:', per, 'total', TRIVIA.length);
process.exit(bad ? 1 : 0);
