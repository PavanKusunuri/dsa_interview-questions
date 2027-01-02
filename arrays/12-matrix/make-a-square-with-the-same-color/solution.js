function canMakeSquare(grid) {
  for (const r of [0, 1]) {
    for (const c of [0, 1]) {
      const black = [grid[r][c], grid[r][c + 1], grid[r + 1][c], grid[r + 1][c + 1]].filter((x) => x === 'B').length;
      if (black !== 2) return true;
    }
  }
  return false;
}

module.exports = { canMakeSquare };
