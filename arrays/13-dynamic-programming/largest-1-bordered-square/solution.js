function largest1BorderedSquare(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const left = Array.from({ length: rows }, () => new Array(cols).fill(0));
  const up = Array.from({ length: rows }, () => new Array(cols).fill(0));
  let best = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!grid[r][c]) continue;
      left[r][c] = 1 + (c ? left[r][c - 1] : 0);
      up[r][c] = 1 + (r ? up[r - 1][c] : 0);
      for (let s = Math.min(left[r][c], up[r][c]); s > best; s--) {
        if (left[r - s + 1][c] >= s && up[r][c - s + 1] >= s) {
          best = s;
          break;
        }
      }
    }
  }
  return best * best;
}

module.exports = { largest1BorderedSquare };
