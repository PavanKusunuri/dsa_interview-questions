function minimumMoves(arr) {
  const n = arr.length;
  const best = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i + 1; j <= n; j++) {
      if (j - i === 1) {
        best[i][j] = 1;
        continue;
      }
      let low = arr[i] === arr[j - 1] ? Math.max(1, best[i + 1][j - 1]) : Infinity;
      for (let k = i + 1; k < j; k++) low = Math.min(low, best[i][k] + best[k][j]);
      best[i][j] = low;
    }
  }
  return best[0][n];
}

module.exports = { minimumMoves };
