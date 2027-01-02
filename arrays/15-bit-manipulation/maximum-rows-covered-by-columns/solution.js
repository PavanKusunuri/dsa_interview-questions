function maximumRows(matrix, numSelect) {
  const rows = matrix.map((row) => row.reduce((mask, v, j) => mask | (v << j), 0));
  let best = 0;
  for (let mask = 0; mask < 1 << matrix[0].length; mask++) {
    if (mask.toString(2).replace(/0/g, '').length !== numSelect) continue;
    best = Math.max(best, rows.filter((row) => (row & mask) === row).length);
  }
  return best;
}

module.exports = { maximumRows };
