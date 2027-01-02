function minCost(n, cuts) {
  const points = [0, ...cuts, n].sort((a, b) => a - b);
  const size = points.length;
  const best = Array.from({ length: size }, () => new Array(size).fill(0));
  for (let i = size - 3; i >= 0; i--) {
    for (let j = i + 2; j < size; j++) {
      let cost = Infinity;
      for (let k = i + 1; k < j; k++) cost = Math.min(cost, best[i][k] + best[k][j]);
      best[i][j] = cost + points[j] - points[i];
    }
  }
  return best[0][size - 1];
}

module.exports = { minCost };
