function maxAreaOfIsland(grid) {
  const area = (r, c) => {
    if (!grid[r]?.[c]) return 0;
    grid[r][c] = 0;
    return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1);
  };
  let best = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) best = Math.max(best, area(r, c));
  }
  return best;
}

module.exports = { maxAreaOfIsland };
