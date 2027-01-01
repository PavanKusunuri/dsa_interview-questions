function maxRemovals(source, pattern, targetIndices) {
  const targets = new Set(targetIndices);
  const m = pattern.length;
  const dp = new Array(m + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < source.length; i++) {
    const cost = targets.has(i) ? 1 : 0;
    for (let j = m; j > 0; j--) {
      if (pattern[j - 1] === source[i]) dp[j] = Math.min(dp[j], dp[j - 1] + cost);
    }
  }
  return targetIndices.length - dp[m];
}

module.exports = { maxRemovals };
