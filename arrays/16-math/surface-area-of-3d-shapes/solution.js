function surfaceArea(grid) {
  let total = 0;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v) total += 4 * v + 2;
      if (r) total -= 2 * Math.min(v, grid[r - 1][c]);
      if (c) total -= 2 * Math.min(v, row[c - 1]);
    })
  );
  return total;
}

module.exports = { surfaceArea };
