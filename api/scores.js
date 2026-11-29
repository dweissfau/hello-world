// Shared leaderboard. Stores scores in Upstash Redis (the Vercel Marketplace
// "Upstash for Redis" integration sets the env vars this reads).
//   GET  /api/scores?day=YYYY-MM-DD  -> { day, scores: [...], alltime: [...] }
//   POST /api/scores { name, mode, day, picks: [7 point values] }
const MODES = ['jets', 'knicks', 'op', 'movies', 'trio', 'all'];
const POINTS = [0, 10, 30, 60, 85, 100];
const DAY = /^\d{4}-\d\d-\d\d$/;

const mem = new Map(); // DEV_MEMORY_DB only
function memExec(cmds) {
  return cmds.map(([op, key, ...a]) => {
    const h = mem.get(key) || mem.set(key, new Map()).get(key);
    if (op === 'HSETNX') { if (h.has(a[0])) return 0; h.set(a[0], a[1]); return 1; }
    if (op === 'HSET') { h.set(a[0], a[1]); return 1; }
    if (op === 'HINCRBY') { const v = Number(h.get(a[0]) || 0) + Number(a[1]); h.set(a[0], String(v)); return v; }
    if (op === 'HGETALL') return [...h.entries()].flat();
    throw new Error('unsupported ' + op);
  });
}

async function redis(cmds) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    if (process.env.DEV_MEMORY_DB) return memExec(cmds);
    const e = new Error('no_db'); e.code = 'no_db'; throw e;
  }
  const r = await fetch(url.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  const out = await r.json();
  const bad = out.find((x) => x.error);
  if (bad) throw new Error(bad.error);
  return out.map((x) => x.result);
}

function etToday(offsetDays) {
  const d = new Date(Date.now() + (offsetDays || 0) * 86400000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
const pairs = (flat) => {
  const o = {};
  for (let i = 0; i < (flat || []).length; i += 2) o[flat[i]] = flat[i + 1];
  return o;
};

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const day = DAY.test(req.query.day || '') ? req.query.day : etToday();
      const [dayFlat, ptsFlat, nFlat, namesFlat] = await redis([
        ['HGETALL', 'db:day:' + day], ['HGETALL', 'db:pts'], ['HGETALL', 'db:rounds'], ['HGETALL', 'db:names'],
      ]);
      const names = pairs(namesFlat), pts = pairs(ptsFlat), rounds = pairs(nFlat);
      const scores = Object.entries(pairs(dayFlat)).map(([field, v]) => {
        const [mode, key] = field.split('|');
        return { name: names[key] || key, mode, score: Number(JSON.parse(v).score) };
      });
      const alltime = Object.keys(pts)
        .map((key) => ({ name: names[key] || key, total: Number(pts[key]), rounds: Number(rounds[key] || 0) }))
        .sort((a, b) => b.total - a.total);
      return res.status(200).json({ day, scores, alltime });
    }

    if (req.method === 'POST') {
      const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const name = String(b.name || '').trim().replace(/\s+/g, ' ').slice(0, 16);
      const key = name.toLowerCase().replace(/[^a-z0-9 _-]/g, '');
      const picks = Array.isArray(b.picks) ? b.picks.map(Number) : [];
      const okDay = DAY.test(b.day || '') && [etToday(-1), etToday(), etToday(1)].includes(b.day);
      if (!key || !MODES.includes(b.mode) || !okDay || picks.length !== 7 || picks.some((p) => !POINTS.includes(p))) {
        return res.status(400).json({ error: 'bad_request' });
      }
      const score = picks.reduce((a, c) => a + c, 0);
      const [isNew] = await redis([['HSETNX', 'db:day:' + b.day, b.mode + '|' + key, JSON.stringify({ score, picks })]]);
      if (isNew) {
        await redis([['HINCRBY', 'db:pts', key, score], ['HINCRBY', 'db:rounds', key, 1], ['HSET', 'db:names', key, name]]);
      }
      return res.status(200).json({ ok: true, score, duplicate: !isNew });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  } catch (e) {
    if (e.code === 'no_db') return res.status(503).json({ error: 'no_db' });
    return res.status(500).json({ error: 'server_error' });
  }
};
