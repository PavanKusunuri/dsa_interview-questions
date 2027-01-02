function findMaxFish(grid) {
  const cols = grid[0].length;
  const seen = new Set();
  const fill = (r, c) => {
    if (!grid[r]?.[c] || seen.has(r * cols + c)) return 0;
    seen.add(r * cols + c);
    return grid[r][c] + fill(r + 1, c) + fill(r - 1, c) + fill(r, c + 1) + fill(r, c - 1);
  };
  let best = 0;
  grid.forEach((row, r) => row.forEach((_, c) => (best = Math.max(best, fill(r, c)))));
  return best;
}

module.exports = { findMaxFish };
