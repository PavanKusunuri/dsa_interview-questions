function mergeStones(stones, k) {
  const n = stones.length;
  if ((n - 1) % (k - 1)) return -1;
  const prefix = [0];
  for (const x of stones) prefix.push(prefix[prefix.length - 1] + x);
  const best = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let length = k; length <= n; length++) {
    for (let i = 0; i + length <= n; i++) {
      const j = i + length - 1;
      let cost = Infinity;
      for (let m = i; m < j; m += k - 1) cost = Math.min(cost, best[i][m] + best[m + 1][j]);
      if ((length - 1) % (k - 1) === 0) cost += prefix[j + 1] - prefix[i];
      best[i][j] = cost;
    }
  }
  return best[0][n - 1];
}

module.exports = { mergeStones };
