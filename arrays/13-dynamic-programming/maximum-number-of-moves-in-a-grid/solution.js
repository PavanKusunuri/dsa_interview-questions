function maxMoves(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let rows = new Set(grid.keys());
  for (let c = 1; c < n; c++) {
    const next = new Set();
    for (const r of rows) {
      for (const x of [r - 1, r, r + 1]) if (x >= 0 && x < m && grid[x][c] > grid[r][c - 1]) next.add(x);
    }
    if (!next.size) return c - 1;
    rows = next;
  }
  return n - 1;
}

module.exports = { maxMoves };
