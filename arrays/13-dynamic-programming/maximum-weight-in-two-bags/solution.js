function maxWeight(weights, w1, w2) {
  const best = Array.from({ length: w1 + 1 }, () => new Array(w2 + 1).fill(0));
  for (const x of weights) {
    for (let a = w1; a >= 0; a--) {
      for (let b = w2; b >= 0; b--) {
        if (a >= x) best[a][b] = Math.max(best[a][b], best[a - x][b] + x);
        if (b >= x) best[a][b] = Math.max(best[a][b], best[a][b - x] + x);
      }
    }
  }
  return best[w1][w2];
}

module.exports = { maxWeight };
