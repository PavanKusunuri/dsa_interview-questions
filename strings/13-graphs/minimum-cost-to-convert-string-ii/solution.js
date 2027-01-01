function minimumCostConvertStrings(source, target, original, changed, cost) {
  const ids = new Map();
  for (const word of [...original, ...changed]) if (!ids.has(word)) ids.set(word, ids.size);
  const m = ids.size;
  const dist = Array.from({ length: m }, () => new Array(m).fill(Infinity));
  original.forEach((a, x) => {
    const i = ids.get(a);
    const j = ids.get(changed[x]);
    dist[i][j] = Math.min(dist[i][j], cost[x]);
  });
  for (let k = 0; k < m; k++) {
    for (const row of dist) {
      if (row[k] === Infinity) continue;
      for (let j = 0; j < m; j++) row[j] = Math.min(row[j], row[k] + dist[k][j]);
    }
  }
  const lengths = [...new Set(original.map((w) => w.length))].sort((a, b) => a - b);
  const n = source.length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] === Infinity) continue;
    if (source[i] === target[i]) dp[i + 1] = Math.min(dp[i + 1], dp[i]);
    for (const size of lengths) {
      if (i + size > n) break;
      const a = ids.get(source.slice(i, i + size));
      const b = ids.get(target.slice(i, i + size));
      if (a === undefined || b === undefined) continue;
      dp[i + size] = Math.min(dp[i + size], dp[i] + (a === b ? 0 : dist[a][b]));
    }
  }
  return dp[n] === Infinity ? -1 : dp[n];
}

module.exports = { minimumCostConvertStrings };
