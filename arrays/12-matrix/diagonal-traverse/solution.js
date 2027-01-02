function findDiagonalOrder(mat) {
  const diagonals = [];
  mat.forEach((row, r) => row.forEach((v, c) => (diagonals[r + c] ??= []).push(v)));
  return diagonals.flatMap((d, i) => (i % 2 ? d : d.reverse()));
}

module.exports = { findDiagonalOrder };
