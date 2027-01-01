function countTexts(pressedKeys) {
  const n = pressedKeys.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= n; i++) {
    const key = pressedKeys[i - 1];
    const limit = key === '7' || key === '9' ? 4 : 3;
    for (let length = 1; length <= limit && length <= i && pressedKeys[i - length] === key; length++) {
      dp[i] = (dp[i] + dp[i - length]) % 1000000007;
    }
  }
  return dp[n];
}

module.exports = { countTexts };
