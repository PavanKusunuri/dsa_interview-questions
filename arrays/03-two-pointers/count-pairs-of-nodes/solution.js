function countPairs(n, edges, queries) {
  const degree = new Array(n + 1).fill(0);
  const shared = new Map();
  for (const [a, b] of edges) {
    degree[a]++;
    degree[b]++;
    const key = Math.min(a, b) * (n + 1) + Math.max(a, b);
    shared.set(key, (shared.get(key) ?? 0) + 1);
  }
  const s = degree.slice(1).sort((a, b) => a - b);
  return queries.map((q) => {
    let total = 0;
    for (let i = 0, j = n; i < n; i++) {
      while (j && s[i] + s[j - 1] > q) j--;
      total += n - Math.max(j, i + 1);
    }
    for (const [key, count] of shared) {
      const both = degree[Math.floor(key / (n + 1))] + degree[key % (n + 1)];
      if (both > q && q >= both - count) total--;
    }
    return total;
  });
}

module.exports = { countPairs };
