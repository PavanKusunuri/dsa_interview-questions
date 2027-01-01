function crackSafe(n, k) {
  const seen = new Set();
  const result = [];
  const dfs = (node) => {
    for (let d = 0; d < k; d++) {
      const code = node + d;
      if (seen.has(code)) continue;
      seen.add(code);
      dfs(code.slice(1));
      result.push(d);
    }
  };
  const start = '0'.repeat(n - 1);
  dfs(start);
  return result.join('') + start;
}

module.exports = { crackSafe };
