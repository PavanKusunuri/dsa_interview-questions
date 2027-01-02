function isToeplitzMatrix(matrix) {
  return matrix.every((row, r) => row.every((v, c) => !r || !c || matrix[r - 1][c - 1] === v));
}

module.exports = { isToeplitzMatrix };
