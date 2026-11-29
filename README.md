# hello-world
hello world test
My name is Daniel Weiss. I am a student at Florida Atlantic University who is entering their senior year.

---

# Deep Bench

A private daily trivia site for two friends. Each prompt asks you to name one thing ("Name a Jets first-round pick from 2015 to 2026"). Any valid answer counts, and rarer answers score more.

## How it plays

- 7 prompts per mode per day, 25 seconds each, typed answers.
- Wrong guesses cost nothing. The first accepted answer locks in.
- Points per answer: Chalk 10, Solid 30, Sharp 60, Deep Cut 85, Unicorn 100. A perfect round is 700.
- New prompts at midnight US Eastern. Both players get the same prompts.
- Six modes: Jets (2015–2026), Knicks (2022–2026), One Piece (anime only), Movies, Triple Threat (Jets + Knicks + One Piece at random) and Everything (all four at random).
- One scored run per mode per day goes on the shared leaderboard. Past days can be replayed as practice.

## Put it on Vercel

1. Go to vercel.com, choose **Add New → Project**, and import this GitHub repo. Leave every setting on its default and press **Deploy**. There is no build step.
2. For the shared leaderboard, open the project in Vercel, go to **Storage → Create Database → Upstash for Redis** (free plan), and connect it to the project. Then redeploy once.

Without step 2 the game still works, but scores stay on each device.

## Run it on your computer

```
npm run dev
```

Then open http://localhost:3000. This uses a temporary in-memory leaderboard.

## Add or fix questions

The question banks are in `data/`. Each answer is listed under its point value, with alternate spellings after a `|`. Run `npm run check` after editing to catch mistakes.

| File | What it holds |
| --- | --- |
| `data/jets.js` | Jets player table and prompts |
| `data/knicks.js` | Knicks player table and prompts |
| `data/onepiece.js` | One Piece prompts |
| `data/movies.js` | Movie prompts |
| `engine.js` | Answer matching and the daily shuffle |
| `app.js`, `style.css`, `index.html` | The screens |
| `api/scores.js` | Leaderboard API |
