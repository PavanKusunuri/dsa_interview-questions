function countUnguarded(m, n, guards, walls) {
  const grid = Array.from({ length: m }, () => new Array(n).fill(0));
  for (const [r, c] of [...guards, ...walls]) grid[r][c] = 2;
  for (const [r, c] of guards) {
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let i = r + dr;
      let j = c + dc;
      while (i >= 0 && i < m && j >= 0 && j < n && grid[i][j] !== 2) {
        grid[i][j] = 1;
        i += dr;
        j += dc;
      }
    }
  }
  return grid.reduce((total, row) => total + row.filter((v) => v === 0).length, 0);
}

module.exports = { countUnguarded };
