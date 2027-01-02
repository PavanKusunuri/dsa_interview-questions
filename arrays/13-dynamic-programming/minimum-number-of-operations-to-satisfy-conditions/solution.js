function minimumOperations(grid) {
  const rows = grid.length;
  let best = new Array(10).fill(0);
  for (let c = 0; c < grid[0].length; c++) {
    const count = new Array(10).fill(0);
    for (const row of grid) count[row[c]]++;
    best = count.map((n, v) => rows - n + Math.min(...best.filter((_, u) => u !== v)));
  }
  return Math.min(...best);
}

module.exports = { minimumOperations };
