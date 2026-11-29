# hello-world
hello world test
My name is Daniel Weiss. I am a student at Florida Atlantic University who is entering their senior year.

---

# Deep Bench

A private daily trivia site for two friends. Each prompt asks you to name one thing ("Name a Jets first-round pick from 2015 to 2026"). Any valid answer counts, and rarer answers score more.

## How it plays

- 7 prompts per mode per day, typed answers. You get 3 seconds to read each prompt, then 25 seconds to answer.
- Wrong guesses cost nothing. The first accepted answer locks in.
- Points per answer: Chalk 10, Solid 30, Sharp 60, Deep Cut 85, Unicorn 100. Each prompt has exactly one Unicorn. A perfect round is 700.
- The recap after question 7 shows every accepted answer for each prompt.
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

## Where the answers come from

| Category | Source |
| --- | --- |
| Jets | Official season rosters 2015–2026 from the open nflverse data set (668 players), plus a hand-written table for fame, trades and Pro Bowls |
| Movies | About 16,500 films merged from three public data sets, plus a hand-written list of 2021–2026 releases. Popularity decides the points |
| Knicks | Hand-written table of every player from 2022-23 to 2025-26 |
| One Piece | Hand-written lists, anime only |

`scripts/build-data.py` rebuilds `data/movies-db.js` and `data/jets-db.js`; the sources are listed at the top of that file.

## Add or fix questions

Hand-written answers are listed under their point value, with alternate spellings after a `|`. Run `npm run check` after editing to catch mistakes. `data/jets-db.js` and `data/movies-db.js` are generated and not edited by hand.
