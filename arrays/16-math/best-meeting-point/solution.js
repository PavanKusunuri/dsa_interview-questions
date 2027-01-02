function minTotalDistance(grid) {
  const rows = [];
  const cols = [];
  grid.forEach((row, r) => row.forEach((v) => v && rows.push(r)));
  for (let c = 0; c < grid[0].length; c++) for (const row of grid) if (row[c]) cols.push(c);
  const spread = (points) => points.reduce((total, x) => total + Math.abs(x - points[points.length >> 1]), 0);
  return spread(rows) + spread(cols);
}

module.exports = { minTotalDistance };
