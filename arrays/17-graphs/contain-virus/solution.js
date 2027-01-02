function containVirus(isInfected) {
  const grid = isInfected;
  const rows = grid.length;
  const cols = grid[0].length;
  let total = 0;
  for (;;) {
    const seen = new Set();
    const regions = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] !== 1 || seen.has(r * cols + c)) continue;
        const cells = [[r, c]];
        const threatened = new Set();
        let walls = 0;
        seen.add(r * cols + c);
        for (let head = 0; head < cells.length; head++) {
          const [x, y] = cells[head];
          for (const [i, j] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
            if (i < 0 || i >= rows || j < 0 || j >= cols) continue;
            if (grid[i][j] === 0) {
              threatened.add(i * cols + j);
              walls++;
            } else if (grid[i][j] === 1 && !seen.has(i * cols + j)) {
              seen.add(i * cols + j);
              cells.push([i, j]);
            }
          }
        }
        regions.push({ threatened, walls, cells });
      }
    }
    regions.sort((a, b) => b.threatened.size - a.threatened.size);
    if (!regions.length || !regions[0].threatened.size) return total;
    total += regions[0].walls;
    for (const [x, y] of regions[0].cells) grid[x][y] = -1;
    for (const { threatened } of regions.slice(1)) {
      for (const key of threatened) grid[Math.floor(key / cols)][key % cols] = 1;
    }
  }
}

module.exports = { containVirus };
