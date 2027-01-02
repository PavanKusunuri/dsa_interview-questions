function minDifficulty(jobDifficulty, d) {
  const n = jobDifficulty.length;
  if (n < d) return -1;
  let best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let day = 0; day < d; day++) {
    const following = new Array(n + 1).fill(Infinity);
    for (let end = 1; end <= n; end++) {
      let hardest = 0;
      for (let start = end - 1; start >= 0; start--) {
        hardest = Math.max(hardest, jobDifficulty[start]);
        following[end] = Math.min(following[end], best[start] + hardest);
      }
    }
    best = following;
  }
  return best[n];
}

module.exports = { minDifficulty };
