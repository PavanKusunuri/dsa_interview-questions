function maxScore(n, k, stayScore, travelScore) {
  let best = new Array(n).fill(0);
  for (const stay of stayScore) {
    best = best.map((value, c) => {
      let result = value + stay[c];
      for (let from = 0; from < n; from++) result = Math.max(result, best[from] + travelScore[from][c]);
      return result;
    });
  }
  return Math.max(...best);
}

module.exports = { maxScore };
