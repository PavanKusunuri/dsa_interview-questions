function minimumOperations(grid) {
  let total = 0;
  for (let c = 0; c < grid[0].length; c++) {
    let last = -1;
    for (const row of grid) {
      last = Math.max(row[c], last + 1);
      total += last - row[c];
    }
  }
  return total;
}

module.exports = { minimumOperations };
