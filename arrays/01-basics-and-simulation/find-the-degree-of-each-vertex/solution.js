function findDegrees(matrix) {
  return matrix.map((row) => row.reduce((a, b) => a + b, 0));
}

module.exports = { findDegrees };
