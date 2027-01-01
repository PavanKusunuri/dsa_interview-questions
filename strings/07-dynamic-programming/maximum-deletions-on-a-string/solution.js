function deleteString(s) {
  const n = s.length;
  const lcp = Array.from({ length: n + 1 }, () => new Uint16Array(n + 1));
  const dp = new Array(n).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = n - 1; j > i; j--) {
      if (s[i] === s[j]) lcp[i][j] = lcp[i + 1][j + 1] + 1;
    }
    for (let k = 1; i + 2 * k <= n; k++) {
      if (lcp[i][i + k] >= k) dp[i] = Math.max(dp[i], 1 + dp[i + k]);
    }
  }
  return dp[0];
}

module.exports = { deleteString };
