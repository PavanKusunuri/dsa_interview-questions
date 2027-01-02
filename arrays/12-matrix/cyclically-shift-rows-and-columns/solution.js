function cyclicShift(n, grid, rowShift, colShift) {
  const rows = grid.map((row, i) => [...row.slice(rowShift[i]), ...row.slice(0, rowShift[i])]);
  return rows.map((row, i) => row.map((_, j) => rows[(i + colShift[j]) % n][j]));
}

module.exports = { cyclicShift };
