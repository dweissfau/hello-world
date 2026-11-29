// Deep Bench — screens and game flow.
(function () {
  const E = window.ENGINE;
  const app = document.getElementById('app');
  const K = 'db1:';
  let tick = null; // running timer
  let pending = null; // auto-advance timeout

  // ---------- storage ----------
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(K + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const getName = () => store.get('name') || '';
  const gameKey = (day, mode, past) => (past ? 'a:' : 'g:') + day + ':' + mode;
  const fresh = () => ({ i: 0, picks: [], deadline: null, done: false, sent: false });

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const modeOf = (id) => E.MODES.find((m) => m.id === id);
  const total = (st) => st.picks.reduce((n, p) => n + p.pts, 0);
  const prettyDay = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  function verdict(score) {
    if (score >= 450) return 'Front office material';
    if (score >= 351) return 'Deep cut artist';
    if (score >= 251) return 'Sharp';
    if (score >= 151) return 'Solid rotation player';
    return 'Riding the chalk';
  }
  function stop() {
    if (tick) clearInterval(tick);
    if (pending) clearTimeout(pending);
    tick = pending = null;
  }
  function shareText(mode, day, st) {
    const squares = st.picks.map((p) => E.tierOf(p.pts).emoji).join('');
    return `Deep Bench · ${mode.name} · ${prettyDay(day)}\n${squares}\n${total(st)}/700`;
  }

  // ---------- home ----------
  function home() {
    const day = E.today();
    const name = getName();
    if (!name) return askName();
    const cards = E.MODES.map((m) => {
      const st = store.get(gameKey(day, m.id));
      let state = 'Not played yet';
      if (st && st.done) state = `<b>${total(st)}</b> / 700 · ${esc(verdict(total(st)))}`;
      else if (st && (st.picks.length || st.deadline)) state = `In progress · question ${Math.min(st.i + 1, 7)} of 7`;
      return `<a class="card m-${m.id} ${st && st.done ? 'done' : ''}" href="#/play/${m.id}">
        <h3>${esc(m.name)}</h3><div class="sub">${esc(m.sub)}</div>
        <div class="state">${state}</div></a>`;
    }).join('');
    app.innerHTML = `
      <div class="hello">
        <h1>Today · ${esc(prettyDay(day))}</h1>
        <div class="who">Playing as <b>${esc(name)}</b> · <button class="link" id="rename">change</button></div>
      </div>
      <div class="grid">${cards}</div>
      <p class="dim small center" style="margin-top:18px">Seven prompts per mode. 25 seconds each. The rarer your answer, the more it scores.</p>`;
    document.getElementById('rename').onclick = askName;
  }

  function askName() {
    stop();
    app.innerHTML = `
      <div class="panel center">
        <h2>Who's playing?</h2>
        <p class="dim">This name shows on the leaderboard. Use the same one every day.</p>
        <form id="nf"><input type="text" id="nm" maxlength="16" autocomplete="off" placeholder="Your name" value="${esc(getName())}">
        <div class="row"><button class="btn" type="submit">Save</button></div></form>
      </div>`;
    const nm = document.getElementById('nm');
    nm.focus();
    document.getElementById('nf').onsubmit = (ev) => {
      ev.preventDefault();
      const v = nm.value.trim().replace(/\s+/g, ' ').slice(0, 16);
      if (!v) return;
      store.set('name', v);
      if (location.hash === '#/' || location.hash === '') home(); else location.hash = '#/';
    };
  }

  // ---------- game ----------
  function play(modeId, day, past) {
    const mode = modeOf(modeId);
    if (!mode) return (location.hash = '#/');
    if (!getName()) return askName();
    const prompts = E.promptsFor(modeId, day);
    const key = gameKey(day, modeId, past);
    const st = store.get(key) || fresh();
    const save = () => store.set(key, st);

    function intro() {
      app.innerHTML = `
        <div class="panel center m-${mode.id}">
          <span class="chip">${past ? 'Past day · practice' : 'Daily round'}</span>
          <h2 style="margin-top:10px">${esc(mode.name)}</h2>
          <p class="dim">${esc(prettyDay(day))} · 7 prompts · 25 seconds each</p>
          <p>Type one answer per prompt. Wrong guesses cost nothing, so keep trying until the clock runs out. Your first accepted answer locks in.</p>
          ${past ? '<p class="dim small">Past days are for fun and do not go on the leaderboard.</p>' : '<p class="dim small">You get one scored run per mode per day. The clock starts when you press Start.</p>'}
          <div class="row"><button class="btn" id="go">Start</button><a class="btn ghost" href="#/">Back</a></div>
        </div>`;
      document.getElementById('go').onclick = question;
    }

    function head() {
      const dots = prompts.map((_, n) => {
        const p = st.picks[n];
        if (p) return `<span class="dot" style="background:var(--${p.pts ? 't' + p.pts : 'miss'})"></span>`;
        return `<span class="dot${n === st.i ? ' now' : ''}"></span>`;
      }).join('');
      return `<div class="game-head"><span>${esc(mode.name)} · ${Math.min(st.i + 1, 7)} of 7</span><span class="dots">${dots}</span><span>${total(st)} pts</span></div>`;
    }

    function question() {
      stop();
      if (st.i >= prompts.length) return finish();
      const p = prompts[st.i];
      if (!st.deadline) { st.deadline = Date.now() + E.SECONDS * 1000; save(); }
      app.innerHTML = `
        <div class="panel m-${p.cat}">
          ${head()}
          <span class="chip">${esc(E.CATS[p.cat])}</span>
          <div class="prompt">${esc(p.q)}</div>
          <div class="timer" id="tm"><i id="bar"></i></div>
          <div class="secs" id="secs"></div>
          <form id="af" autocomplete="off">
            <input type="text" id="ans" placeholder="Type an answer and press Enter" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go">
          </form>
          <div class="say" id="say">Any valid answer counts. Rarer is better.</div>
        </div>`;
      const ans = document.getElementById('ans');
      const say = document.getElementById('say');
      const bar = document.getElementById('bar');
      const secs = document.getElementById('secs');
      const tm = document.getElementById('tm');
      ans.focus();
      const draw = () => {
        const left = Math.max(0, st.deadline - Date.now());
        bar.style.transform = `scaleX(${left / (E.SECONDS * 1000)})`;
        secs.textContent = Math.ceil(left / 1000) + 's';
        tm.classList.toggle('low', left < 6000);
        if (left <= 0) lock({ pts: 0, ans: '' });
      };
      tick = setInterval(draw, 100);
      draw();
      document.getElementById('af').onsubmit = (ev) => {
        ev.preventDefault();
        const typed = ans.value.trim();
        if (!typed) return;
        const hit = E.match(p, typed);
        if (hit) return lock({ pts: hit.pts, ans: hit.display });
        say.textContent = `"${typed}" isn't on the list. Try another.`;
        say.className = 'say bad';
        ans.classList.remove('shake'); void ans.offsetWidth; ans.classList.add('shake');
        ans.value = '';
      };
    }

    function lock(pick) {
      stop();
      const p = prompts[st.i];
      st.picks.push(pick);
      st.i += 1;
      st.deadline = null;
      if (st.i >= prompts.length) st.done = true;
      save();
      const t = E.tierOf(pick.pts);
      const s = E.samples(p);
      app.innerHTML = `
        <div class="panel m-${p.cat}">
          ${head()}
          <div class="reveal">
            <div class="dim small">${esc(p.q)}</div>
            ${pick.pts
              ? `<div class="ans">${esc(pick.ans)}</div><div class="pts p${pick.pts}">+${pick.pts}</div><div class="tier p${pick.pts}">${esc(t.name)}</div>`
              : `<div class="ans p0">Time's up</div><div class="pts p0">+0</div><div class="dim">An easy one was ${esc(s.common[0] || '')}.</div>`}
            <div class="row"><button class="btn" id="nx">${st.done ? 'See results' : 'Next prompt'}</button></div>
          </div>
        </div>`;
      const next = () => { stop(); st.done ? finish() : question(); };
      document.getElementById('nx').onclick = next;
      document.getElementById('nx').focus();
      pending = setTimeout(next, 3500);
    }

    function finish() {
      stop();
      const score = total(st);
      const rows = prompts.map((p, n) => {
        const pick = st.picks[n] || { pts: 0, ans: '' };
        const s = E.samples(p);
        return `<li><div class="q">${esc(E.CATS[p.cat])} · ${esc(p.q)}</div>
          <div class="a"><span class="p${pick.pts}">${pick.pts ? esc(pick.ans) : 'No answer'}</span><span class="p${pick.pts}">${esc(E.tierOf(pick.pts).name)} · ${pick.pts}</span></div>
          <div class="ex">Common: ${esc(s.common.join(', '))} · Rarest: ${esc(s.rare.join(', '))}</div></li>`;
      }).join('');
      app.innerHTML = `
        <div class="panel center m-${mode.id}">
          <span class="chip">${esc(mode.name)} · ${esc(prettyDay(day))}${past ? ' · practice' : ''}</span>
          <div class="total" style="margin-top:14px">${score}<small> / 700</small></div>
          <div class="verdict">${esc(verdict(score))}</div>
          <div class="dim small" id="sync" style="margin-top:8px"></div>
          <div class="row">
            <button class="btn" id="share">Copy result</button>
            <a class="btn ghost" href="#/board">Leaderboard</a>
            <a class="btn ghost" href="#/">More modes</a>
          </div>
        </div>
        <div class="panel"><ul class="rounds">${rows}</ul></div>`;
      document.getElementById('share').onclick = async (ev) => {
        const text = shareText(mode, day, st);
        try { await navigator.clipboard.writeText(text); ev.target.textContent = 'Copied'; }
        catch (e) { window.prompt('Copy your result:', text); }
      };
      if (!past) submit();
    }

    async function submit() {
      const sync = document.getElementById('sync');
      if (st.sent) { if (sync) sync.textContent = 'Saved to the leaderboard.'; return; }
      try {
        const r = await fetch('/api/scores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: getName(), mode: mode.id, day, picks: st.picks.map((p) => p.pts) }),
        });
        const j = await r.json().catch(() => ({}));
        if (r.ok) { st.sent = true; save(); if (sync) sync.textContent = j.duplicate ? 'A score for this name was already on the leaderboard today.' : 'Saved to the leaderboard.'; }
        else if (sync) sync.textContent = j.error === 'no_db' ? 'Leaderboard database is not connected yet, so this score is saved on this device only.' : 'Could not save to the leaderboard. It will retry next time you open this page.';
      } catch (e) {
        if (sync) sync.textContent = 'Offline. The score will be sent next time you open this page.';
      }
    }

    if (st.done) return finish();
    if (!st.picks.length && !st.deadline) return intro();
    question();
  }

  // ---------- leaderboard ----------
  async function board(day) {
    stop();
    const today = E.today();
    day = day && /^\d{4}-\d\d-\d\d$/.test(day) ? day : today;
    app.innerHTML = `
      <div class="panel">
        <div class="datebar">
          <button id="prev" ${day <= E.EPOCH ? 'disabled' : ''}>← Earlier</button>
          <h2>${esc(prettyDay(day))}</h2>
          <button id="next" ${day >= today ? 'disabled' : ''}>Later →</button>
        </div>
        <div id="daily" class="dim">Loading…</div>
      </div>
      <div class="panel"><h3 style="margin-bottom:10px">All-time</h3><div id="alltime" class="dim">Loading…</div></div>`;
    document.getElementById('prev').onclick = () => (location.hash = '#/board/' + E.addDays(day, -1));
    document.getElementById('next').onclick = () => (location.hash = '#/board/' + E.addDays(day, 1));
    const daily = document.getElementById('daily');
    const alltime = document.getElementById('alltime');
    let data;
    try {
      const r = await fetch('/api/scores?day=' + day);
      data = await r.json();
      if (!r.ok) throw new Error(data.error || 'error');
    } catch (e) {
      const mine = E.MODES.map((m) => { const st = store.get(gameKey(day, m.id)); return st && st.done ? `${esc(m.name)}: <b>${total(st)}</b>` : null; }).filter(Boolean);
      daily.innerHTML = (String(e.message) === 'no_db'
        ? 'The shared leaderboard needs a database connected in Vercel (see the README). Until then, scores stay on each device.'
        : 'Could not reach the leaderboard right now.') + (mine.length ? `<p>Your scores on this device: ${mine.join(' · ')}</p>` : '');
      alltime.textContent = '—';
      return;
    }
    const players = {};
    data.scores.forEach((s) => { (players[s.name] = players[s.name] || {})[s.mode] = s.score; });
    const names = Object.keys(players);
    if (!names.length) daily.textContent = 'No scores yet for this day.';
    else {
      const best = {};
      E.MODES.forEach((m) => { best[m.id] = Math.max(0, ...names.map((n) => players[n][m.id] || 0)); });
      const sum = (n) => E.MODES.reduce((t, m) => t + (players[n][m.id] || 0), 0);
      names.sort((a, b) => sum(b) - sum(a));
      daily.className = 'scroll';
      daily.innerHTML = `<table><thead><tr><th>Player</th>${E.MODES.map((m) => `<th>${esc(m.name)}</th>`).join('')}<th>Total</th></tr></thead><tbody>${
        names.map((n) => `<tr><td>${esc(n)}</td>${E.MODES.map((m) => {
          const v = players[n][m.id];
          return `<td class="${v != null && v === best[m.id] && names.length > 1 ? 'win' : ''}">${v != null ? v : '–'}</td>`;
        }).join('')}<td><b>${sum(n)}</b></td></tr>`).join('')}</tbody></table>`;
    }
    if (!data.alltime.length) alltime.textContent = 'Nothing yet.';
    else {
      alltime.className = 'scroll';
      alltime.innerHTML = `<table><thead><tr><th>Player</th><th>Rounds</th><th>Points</th><th>Average</th></tr></thead><tbody>${
        data.alltime.map((a) => `<tr><td>${esc(a.name)}</td><td>${a.rounds}</td><td><b>${a.total}</b></td><td>${a.rounds ? Math.round(a.total / a.rounds) : 0}</td></tr>`).join('')}</tbody></table>`;
    }
  }

  // ---------- past days ----------
  function past() {
    stop();
    const today = E.today();
    const n = E.dayNum(today);
    if (n <= 0) {
      app.innerHTML = '<div class="panel center"><h2>Past days</h2><p class="dim">Nothing here yet. Every finished day shows up here starting tomorrow.</p></div>';
      return;
    }
    const items = [];
    for (let i = 1; i <= Math.min(n, 60); i++) {
      const d = E.addDays(today, -i);
      items.push(`<li><b>${esc(prettyDay(d))}</b><div class="links">${E.MODES.map((m) => {
        const st = store.get(gameKey(d, m.id)) || store.get(gameKey(d, m.id, true));
        return `<a class="m-${m.id}" href="#/past/${d}/${m.id}">${esc(m.name)}${st && st.done ? ' · ' + total(st) : ''}</a>`;
      }).join('')}</div></li>`);
    }
    app.innerHTML = `<div class="panel"><h2>Past days</h2><p class="dim small">Catch up on days you missed. These are practice runs and stay off the leaderboard.</p><ul class="past">${items.join('')}</ul></div>`;
  }

  // ---------- how to play ----------
  function how() {
    stop();
    app.innerHTML = `
      <div class="panel">
        <h2>How to play</h2>
        <ol class="how">
          <li>Pick a mode. Each one gives you <b>7 prompts</b> a day, like "Name a Jets first-round pick".</li>
          <li>You have <b>25 seconds</b> to type one answer. Spelling can be a little off, and last names are fine.</li>
          <li>A guess that isn't on the list costs nothing. Keep guessing until the clock runs out.</li>
          <li>Your first accepted answer locks in. <b>The rarer it is, the more it scores.</b></li>
          <li>You and your friend get the same prompts, and each scored run goes on the leaderboard.</li>
        </ol>
        <div class="tiers">${E.TIERS.map((t) => `<div><span class="tier p${t.pts}">${t.emoji} ${esc(t.name)}</span><span>${t.pts} points</span></div>`).join('')}</div>
        <p class="dim small">A perfect round is 700. Everything resets at midnight Eastern, and old days move to Past days.</p>
        <h3 style="margin-top:16px">Modes</h3>
        <p class="dim">Jets (2015–2026) · Knicks (2022–2026) · One Piece (anime only) · Movies · Triple Threat (Jets, Knicks and One Piece at random) · Everything (all four at random)</p>
        <div class="row"><a class="btn" href="#/">Play</a></div>
      </div>`;
  }

  // ---------- router ----------
  function route() {
    stop();
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    document.querySelectorAll('.top nav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#/' + (parts[0] || '')));
    window.scrollTo(0, 0);
    const today = E.today();
    if (parts[0] === 'play') return play(parts[1], today, false);
    if (parts[0] === 'past' && parts[1] && parts[2]) {
      const ok = /^\d{4}-\d\d-\d\d$/.test(parts[1]) && parts[1] >= E.EPOCH && parts[1] < today;
      return ok ? play(parts[2], parts[1], true) : (location.hash = '#/past');
    }
    if (parts[0] === 'past') return past();
    if (parts[0] === 'board') return board(parts[1]);
    if (parts[0] === 'how') return how();
    home();
  }

  // Send any finished daily rounds that never reached the leaderboard.
  async function resend() {
    const day = E.today();
    const name = getName();
    if (!name) return;
    for (const m of E.MODES) {
      const key = gameKey(day, m.id);
      const st = store.get(key);
      if (!st || !st.done || st.sent) continue;
      try {
        const r = await fetch('/api/scores', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, mode: m.id, day, picks: st.picks.map((p) => p.pts) }) });
        if (r.ok) { st.sent = true; store.set(key, st); } else return;
      } catch (e) { return; }
    }
  }

  window.addEventListener('hashchange', route);
  route();
  resend();
})();
