function maxCoins(nums) {
  const a = [1, ...nums, 1];
  const n = a.length;
  const best = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let length = 2; length < n; length++) {
    for (let i = 0; i + length < n; i++) {
      const j = i + length;
      for (let k = i + 1; k < j; k++) {
        best[i][j] = Math.max(best[i][j], best[i][k] + best[k][j] + a[i] * a[k] * a[j]);
      }
    }
  }
  return best[0][n - 1];
}

module.exports = { maxCoins };
