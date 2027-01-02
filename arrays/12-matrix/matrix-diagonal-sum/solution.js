function diagonalSum(mat) {
  const n = mat.length;
  const total = mat.reduce((sum, row, i) => sum + row[i] + row[n - 1 - i], 0);
  return total - (n % 2 ? mat[n >> 1][n >> 1] : 0);
}

module.exports = { diagonalSum };
