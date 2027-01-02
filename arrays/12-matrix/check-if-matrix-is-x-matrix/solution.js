function checkXMatrix(grid) {
  const n = grid.length;
  return grid.every((row, i) => row.every((v, j) => (v !== 0) === (i === j || i + j === n - 1)));
}

module.exports = { checkXMatrix };
