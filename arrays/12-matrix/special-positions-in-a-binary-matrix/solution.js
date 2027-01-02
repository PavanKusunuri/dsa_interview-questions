function numSpecial(mat) {
  const rows = mat.map((row) => row.reduce((a, b) => a + b, 0));
  const cols = mat[0].map((_, c) => mat.reduce((a, row) => a + row[c], 0));
  let total = 0;
  mat.forEach((row, r) => row.forEach((v, c) => v && rows[r] === 1 && cols[c] === 1 && total++));
  return total;
}

module.exports = { numSpecial };
