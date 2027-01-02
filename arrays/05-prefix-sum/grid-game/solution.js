function gridGame(grid) {
  let top = grid[0].reduce((a, b) => a + b, 0);
  let bottom = 0;
  let best = Infinity;
  for (let c = 0; c < grid[0].length; c++) {
    top -= grid[0][c];
    best = Math.min(best, Math.max(top, bottom));
    bottom += grid[1][c];
  }
  return best;
}

module.exports = { gridGame };
