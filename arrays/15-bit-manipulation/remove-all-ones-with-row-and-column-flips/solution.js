function removeOnes(grid) {
  const first = grid[0].join('');
  const inverse = grid[0].map((v) => 1 - v).join('');
  return grid.every((row) => row.join('') === first || row.join('') === inverse);
}

module.exports = { removeOnes };
