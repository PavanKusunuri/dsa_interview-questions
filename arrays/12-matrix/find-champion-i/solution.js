function findChampion(grid) {
  return grid.findIndex((row) => row.reduce((a, b) => a + b, 0) === grid.length - 1);
}

module.exports = { findChampion };
