function paintWalls(cost, time) {
  const n = cost.length;
  const best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  cost.forEach((c, i) => {
    for (let j = n; j > 0; j--) best[j] = Math.min(best[j], best[Math.max(0, j - time[i] - 1)] + c);
  });
  return best[n];
}

module.exports = { paintWalls };
