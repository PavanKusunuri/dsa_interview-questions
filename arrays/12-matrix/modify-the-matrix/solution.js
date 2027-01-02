function modifiedMatrix(matrix) {
  const top = matrix[0].map((_, c) => Math.max(...matrix.map((row) => row[c])));
  return matrix.map((row) => row.map((x, c) => (x === -1 ? top[c] : x)));
}

module.exports = { modifiedMatrix };
