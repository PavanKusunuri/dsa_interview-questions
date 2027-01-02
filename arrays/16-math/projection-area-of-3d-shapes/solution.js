function projectionArea(grid) {
  let total = 0;
  grid.forEach((row, r) => {
    total += row.filter((v) => v > 0).length + Math.max(...row) + Math.max(...grid.map((line) => line[r]));
  });
  return total;
}

module.exports = { projectionArea };
