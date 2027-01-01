function countAllPalindromicSubsequences(s) {
  const n = s.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      dp[i][j] =
        s[i] === s[j]
          ? dp[i + 1][j] + dp[i][j - 1] + 1
          : dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1];
    }
  }
  return n ? dp[0][n - 1] : 0;
}

module.exports = { countAllPalindromicSubsequences };
