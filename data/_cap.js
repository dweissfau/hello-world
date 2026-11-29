// Loaded after the hand-built banks: a prompt with too many possible answers
// is too vague to be a good question, so it is left out.
(function (g) {
  const MAX = 130;
  for (let i = g.TRIVIA.length - 1; i >= 0; i--) {
    const p = g.TRIVIA[i];
    if (!p.a || p.keep) continue;
    const n = Object.keys(p.a).reduce((t, k) => t + p.a[k].length, 0);
    if (n > MAX) g.TRIVIA.splice(i, 1);
  }
})(globalThis);
