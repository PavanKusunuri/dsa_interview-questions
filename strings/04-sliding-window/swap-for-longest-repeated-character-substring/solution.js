function maxRepOpt1(text) {
  const total = {};
  for (const c of text) total[c] = (total[c] ?? 0) + 1;
  const runs = text.match(/(.)\1*/g);
  let best = 0;
  runs.forEach((run, i) => {
    const c = run[0];
    best = Math.max(best, Math.min(run.length + 1, total[c]));
    if (i + 2 < runs.length && runs[i + 2][0] === c && runs[i + 1].length === 1) {
      best = Math.max(best, Math.min(run.length + runs[i + 2].length + 1, total[c]));
    }
  });
  return best;
}

module.exports = { maxRepOpt1 };
