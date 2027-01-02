function countNegatives(grid) {
  let c = grid[0].length;
  let total = 0;
  for (const row of grid) {
    while (c && row[c - 1] < 0) c--;
    total += row.length - c;
  }
  return total;
}

module.exports = { countNegatives };
