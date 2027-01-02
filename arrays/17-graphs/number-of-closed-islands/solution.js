function closedIsland(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const closed = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (grid[r][c]) return true;
    grid[r][c] = 1;
    const sides = [closed(r + 1, c), closed(r - 1, c), closed(r, c + 1), closed(r, c - 1)];
    return sides.every(Boolean);
  };
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) if (!grid[r][c] && closed(r, c)) count++;
  }
  return count;
}

module.exports = { closedIsland };
