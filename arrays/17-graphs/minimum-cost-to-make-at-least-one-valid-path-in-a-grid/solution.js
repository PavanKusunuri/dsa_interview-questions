function minCost(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  const best = new Array(rows * cols).fill(Infinity);
  best[0] = 0;
  let frontier = [0];
  for (let cost = 0; frontier.length; cost++) {
    const following = [];
    while (frontier.length) {
      const cell = frontier.pop();
      if (best[cell] !== cost) continue;
      const r = Math.floor(cell / cols);
      const c = cell % cols;
      directions.forEach(([dr, dc], index) => {
        const i = r + dr;
        const j = c + dc;
        if (i < 0 || i >= rows || j < 0 || j >= cols) return;
        const step = cost + (grid[r][c] !== index + 1 ? 1 : 0);
        const next = i * cols + j;
        if (step < best[next]) {
          best[next] = step;
          (step === cost ? frontier : following).push(next);
        }
      });
    }
    frontier = following;
  }
  return best[rows * cols - 1];
}

module.exports = { minCost };
