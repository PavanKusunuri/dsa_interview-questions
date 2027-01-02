function islandPerimeter(grid) {
  let total = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (!grid[r][c]) continue;
      total += 4;
      if (r && grid[r - 1][c]) total -= 2;
      if (c && grid[r][c - 1]) total -= 2;
    }
  }
  return total;
}

module.exports = { islandPerimeter };
