function minimumWhiteTiles(floor, numCarpets, carpetLen) {
  const n = floor.length;
  let dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) dp[i] = dp[i - 1] + (floor[i - 1] === '1' ? 1 : 0);
  for (let c = 0; c < numCarpets; c++) {
    const next = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
      next[i] = Math.min(next[i - 1] + (floor[i - 1] === '1' ? 1 : 0), dp[Math.max(0, i - carpetLen)]);
    }
    dp = next;
  }
  return dp[n];
}

module.exports = { minimumWhiteTiles };
