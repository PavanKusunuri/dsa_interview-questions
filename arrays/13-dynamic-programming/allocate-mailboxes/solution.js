function minDistance(houses, k) {
  const h = [...houses].sort((a, b) => a - b);
  const n = h.length;
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) cost[i][j] = (j - i > 1 ? cost[i + 1][j - 1] : 0) + h[j] - h[i];
  }
  let best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let box = 0; box < k; box++) {
    const following = [0];
    for (let j = 1; j <= n; j++) {
      let value = Infinity;
      for (let i = 0; i < j; i++) value = Math.min(value, best[i] + cost[i][j - 1]);
      following.push(value);
    }
    best = following;
  }
  return best[n];
}

module.exports = { minDistance };
