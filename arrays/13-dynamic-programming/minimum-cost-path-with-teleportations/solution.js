function minCost(grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  const top = grid.reduce((best, row) => Math.max(best, ...row), 0);
  let jump = new Array(top + 2).fill(Infinity);
  let answer = 0;
  for (let used = 0; used <= k; used++) {
    const next = new Array(top + 2).fill(Infinity);
    const row = new Array(n).fill(Infinity);
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        const v = grid[i][j];
        if (i || j) row[j] = Math.min(jump[v], Math.min(row[j], j ? row[j - 1] : Infinity) + v);
        else row[j] = 0;
        next[v] = Math.min(next[v], row[j]);
      }
    }
    for (let v = top; v >= 0; v--) next[v] = Math.min(next[v], next[v + 1]);
    jump = next;
    answer = row[n - 1];
  }
  return answer;
}

module.exports = { minCost };
