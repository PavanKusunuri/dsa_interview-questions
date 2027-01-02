function countPaths(grid) {
  const MOD = 1000000007;
  const ways = grid.map((row) => row.map(() => 1));
  const cells = grid.flatMap((row, r) => row.map((v, c) => [v, r, c])).sort((a, b) => a[0] - b[0]);
  let total = 0;
  for (const [value, r, c] of cells) {
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (grid[i]?.[j] < value) ways[r][c] = (ways[r][c] + ways[i][j]) % MOD;
    }
    total = (total + ways[r][c]) % MOD;
  }
  return total;
}

module.exports = { countPaths };
