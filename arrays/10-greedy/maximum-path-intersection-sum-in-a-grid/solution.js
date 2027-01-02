function maxScore(grid) {
  let best = -Infinity;
  for (const row of grid.slice(1, -1)) for (const x of row.slice(1, -1)) best = Math.max(best, x);
  const columns = grid[0].map((_, c) => grid.map((row) => row[c]));
  for (const line of [...grid, ...columns]) {
    let ending = line[0];
    for (let i = 1; i < line.length; i++) {
      best = Math.max(best, ending + line[i]);
      ending = Math.max(line[i], ending + line[i]);
    }
  }
  return best;
}

module.exports = { maxScore };
