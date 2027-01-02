function minOperations(grid, x) {
  const values = grid.flat().sort((a, b) => a - b);
  if (values.some((v) => (v - values[0]) % x)) return -1;
  const median = values[values.length >> 1];
  return values.reduce((total, v) => total + Math.abs(v - median), 0) / x;
}

module.exports = { minOperations };
