function minConversionOperations(word1, word2) {
  const n = word1.length;
  const cost = (from, to, reversed) => {
    const pending = new Map();
    let steps = 0;
    for (let k = from; k < to; k++) {
      const x = word1[reversed ? from + to - 1 - k : k];
      const y = word2[k];
      if (x === y) continue;
      if (pending.get(y + x)) pending.set(y + x, pending.get(y + x) - 1);
      else {
        pending.set(x + y, (pending.get(x + y) ?? 0) + 1);
        steps++;
      }
    }
    return steps;
  };
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    dp[i] = Infinity;
    for (let j = 0; j < i; j++) {
      dp[i] = Math.min(dp[i], dp[j] + Math.min(cost(j, i, false), 1 + cost(j, i, true)));
    }
  }
  return dp[n];
}

module.exports = { minConversionOperations };
