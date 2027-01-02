function maxConsistentColumns(grid, limit) {
  const best = [];
  for (let j = 0; j < grid[0].length; j++) {
    let length = 1;
    for (let i = 0; i < j; i++) {
      if (best[i] >= length && grid.every((row) => Math.abs(row[i] - row[j]) <= limit)) length = best[i] + 1;
    }
    best.push(length);
  }
  return Math.max(...best);
}

module.exports = { maxConsistentColumns };
