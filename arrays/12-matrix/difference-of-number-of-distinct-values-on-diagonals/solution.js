function differenceOfDistinctValues(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const result = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let d = 1 - n; d < m; d++) {
    const cells = [];
    for (let r = Math.max(0, d); r < m && r - d < n; r++) cells.push([r, r - d]);
    let seen = new Set();
    for (const [r, c] of cells) {
      result[r][c] = seen.size;
      seen.add(grid[r][c]);
    }
    seen = new Set();
    for (const [r, c] of cells.reverse()) {
      result[r][c] = Math.abs(result[r][c] - seen.size);
      seen.add(grid[r][c]);
    }
  }
  return result;
}

module.exports = { differenceOfDistinctValues };
