function canPartitionGrid(grid) {
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const total = sum(grid.map(sum));
  const check = (g) => {
    const width = g[0].length;
    const seen = new Set();
    let running = 0;
    for (let i = 0; i + 1 < g.length; i++) {
      for (const v of g[i]) seen.add(v);
      running += sum(g[i]);
      const extra = 2 * running - total;
      if (extra === 0) return true;
      if (extra < 0) continue;
      if (width === 1) {
        if (extra === g[0][0] || extra === g[i][0]) return true;
      } else if (i === 0) {
        if (extra === g[0][0] || extra === g[0][width - 1]) return true;
      } else if (seen.has(extra)) return true;
    }
    return false;
  };
  const turned = grid[0].map((_, c) => grid.map((row) => row[c]));
  return [grid, [...grid].reverse(), turned, [...turned].reverse()].some(check);
}

module.exports = { canPartitionGrid };
