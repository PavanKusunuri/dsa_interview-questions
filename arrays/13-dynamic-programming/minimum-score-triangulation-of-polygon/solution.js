function minScoreTriangulation(values) {
  const n = values.length;
  const best = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 3; i >= 0; i--) {
    for (let j = i + 2; j < n; j++) {
      let cost = Infinity;
      for (let k = i + 1; k < j; k++) {
        cost = Math.min(cost, best[i][k] + best[k][j] + values[i] * values[k] * values[j]);
      }
      best[i][j] = cost;
    }
  }
  return best[0][n - 1];
}

module.exports = { minScoreTriangulation };
