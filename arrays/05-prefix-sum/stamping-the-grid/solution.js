function possibleToStamp(grid, stampHeight, stampWidth) {
  const rows = grid.length;
  const cols = grid[0].length;
  const filled = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      filled[r + 1][c + 1] = filled[r][c + 1] + filled[r + 1][c] - filled[r][c] + grid[r][c];
    }
  }
  const change = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let r = 0; r + stampHeight <= rows; r++) {
    for (let c = 0; c + stampWidth <= cols; c++) {
      const r2 = r + stampHeight;
      const c2 = c + stampWidth;
      if (filled[r2][c2] - filled[r][c2] - filled[r2][c] + filled[r][c]) continue;
      change[r][c]++;
      change[r2][c]--;
      change[r][c2]--;
      change[r2][c2]++;
    }
  }
  const above = new Array(cols).fill(0);
  for (let r = 0; r < rows; r++) {
    let running = 0;
    for (let c = 0; c < cols; c++) {
      running += change[r][c];
      above[c] += running;
      if (!grid[r][c] && !above[c]) return false;
    }
  }
  return true;
}

module.exports = { possibleToStamp };
