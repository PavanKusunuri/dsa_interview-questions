function maxKilledEnemies(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const hits = grid.map((row) => row.map(() => 0));
  const lines = [];
  for (let r = 0; r < m; r++) lines.push(Array.from({ length: n }, (_, c) => [r, c]));
  for (let c = 0; c < n; c++) lines.push(Array.from({ length: m }, (_, r) => [r, c]));
  for (const line of lines) {
    let segment = [];
    let enemies = 0;
    for (const cell of [...line, null]) {
      const value = cell ? grid[cell[0]][cell[1]] : 'W';
      if (value === 'W') {
        for (const [r, c] of segment) hits[r][c] += enemies;
        segment = [];
        enemies = 0;
      } else if (value === 'E') enemies++;
      else segment.push(cell);
    }
  }
  return Math.max(...hits.map((row) => Math.max(...row)));
}

module.exports = { maxKilledEnemies };
