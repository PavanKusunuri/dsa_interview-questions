function maximumMinutes(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const neighbours = (r, c) =>
    [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(
      ([i, j]) => i >= 0 && i < rows && j >= 0 && j < cols && grid[i][j] !== 2
    );
  const fire = grid.map((row) => row.map((v) => (v === 1 ? 0 : Infinity)));
  const queue = [];
  grid.forEach((row, r) => row.forEach((v, c) => v === 1 && queue.push([r, c])));
  for (const [r, c] of queue) {
    for (const [i, j] of neighbours(r, c)) {
      if (fire[i][j] === Infinity) {
        fire[i][j] = fire[r][c] + 1;
        queue.push([i, j]);
      }
    }
  }
  const safe = (wait) => {
    if (wait >= fire[0][0]) return false;
    const walk = [[0, 0, wait]];
    const seen = new Set([0]);
    for (const [r, c, t] of walk) {
      for (const [i, j] of neighbours(r, c)) {
        if (i === rows - 1 && j === cols - 1) {
          if (t + 1 <= fire[i][j]) return true;
        } else if (!seen.has(i * cols + j) && t + 1 < fire[i][j]) {
          seen.add(i * cols + j);
          walk.push([i, j, t + 1]);
        }
      }
    }
    return false;
  };
  let low = -1;
  let high = rows * cols;
  if (safe(high)) return 1000000000;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (safe(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maximumMinutes };
