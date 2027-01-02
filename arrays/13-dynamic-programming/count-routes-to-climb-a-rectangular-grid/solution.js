function numberOfRoutes(grid, d) {
  const MOD = 1000000007;
  const m = grid[0].length;
  const reach = Math.floor(Math.sqrt(d * d - 1));
  const window = (values, width, row) => {
    const prefix = [0];
    for (const v of values) prefix.push((prefix[prefix.length - 1] + v) % MOD);
    return values.map((_, c) =>
      row[c] === '.' ? (prefix[Math.min(m, c + width + 1)] - prefix[Math.max(0, c - width)] + MOD) % MOD : 0,
    );
  };
  let arrived = [...grid[grid.length - 1]].map((cell) => (cell === '.' ? 1 : 0));
  let total = [];
  for (let i = grid.length - 1; i >= 0; i--) {
    if (i < grid.length - 1) arrived = window(total, reach, grid[i]);
    total = window(arrived, d, grid[i]);
  }
  return total.reduce((a, b) => (a + b) % MOD, 0);
}

module.exports = { numberOfRoutes };
