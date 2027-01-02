function minimumVisitedCells(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const seen = new Array(m * n).fill(0);
  seen[0] = 1;
  const rows = Array.from({ length: m }, () => Array.from({ length: n + 1 }, (_, i) => i));
  const cols = Array.from({ length: n }, () => Array.from({ length: m + 1 }, (_, i) => i));
  const find = (following, x) => {
    while (following[x] !== x) {
      following[x] = following[following[x]];
      x = following[x];
    }
    return x;
  };
  const queue = [[0, 0]];
  for (const [r, c] of queue) {
    const step = grid[r][c];
    const here = seen[r * n + c];
    for (let x = find(rows[r], c + 1); x < n && x <= c + step; x = find(rows[r], x + 1)) {
      if (!seen[r * n + x]) {
        seen[r * n + x] = here + 1;
        queue.push([r, x]);
      }
      rows[r][x] = x + 1;
    }
    for (let y = r + 1 < m ? find(cols[c], r + 1) : m; y < m && y <= r + step; y = find(cols[c], y + 1)) {
      if (!seen[y * n + c]) {
        seen[y * n + c] = here + 1;
        queue.push([y, c]);
      }
      cols[c][y] = y + 1;
    }
  }
  return seen[m * n - 1] || -1;
}

module.exports = { minimumVisitedCells };
