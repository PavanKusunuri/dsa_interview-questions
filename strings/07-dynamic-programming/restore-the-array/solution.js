function numberOfArrays(s, k) {
  const mod = 1000000007;
  const n = s.length;
  const dp = new Array(n + 1).fill(0);
  dp[n] = 1;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === '0') continue;
    let value = 0;
    for (let j = i; j < n; j++) {
      value = value * 10 + Number(s[j]);
      if (value > k) break;
      dp[i] = (dp[i] + dp[j + 1]) % mod;
    }
  }
  return dp[0];
}

module.exports = { numberOfArrays };
