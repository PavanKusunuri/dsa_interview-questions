function maxTrailingZeros(grid) {
  const factors = (x, p) => {
    let count = 0;
    for (; x % p === 0; x /= p) count++;
    return count;
  };
  const running = (line) => {
    const result = [[0, 0]];
    for (const [two, five] of line) {
      const last = result[result.length - 1];
      result.push([last[0] + two, last[1] + five]);
    }
    return result;
  };
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cells = grid.map((row) => row.map((x) => [factors(x, 2), factors(x, 5)]));
  const across = cells.map(running);
  const down = grid[0].map((_, c) => running(cells.map((row) => row[c])));
  const rows = grid.length;
  const cols = grid[0].length;
  let best = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sideways = [across[r][c + 1], minus(across[r][cols], across[r][c])];
      const vertical = [down[c][r], minus(down[c][rows], down[c][r + 1])]; // corner excluded
      for (const h of sideways) {
        for (const v of vertical) best = Math.max(best, Math.min(h[0] + v[0], h[1] + v[1]));
      }
    }
  }
  return best;
}

module.exports = { maxTrailingZeros };
