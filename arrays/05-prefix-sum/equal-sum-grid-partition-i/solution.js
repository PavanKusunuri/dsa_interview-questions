function canPartitionGrid(grid) {
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const total = sum(grid.map(sum));
  return [grid, grid[0].map((_, c) => grid.map((row) => row[c]))].some((lines) => {
    let running = 0;
    return lines.slice(0, -1).some((line) => 2 * (running += sum(line)) === total);
  });
}

module.exports = { canPartitionGrid };
