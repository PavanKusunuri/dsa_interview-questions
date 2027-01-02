function equalPairs(grid) {
  const rows = new Map();
  for (const row of grid) rows.set(row.join(','), (rows.get(row.join(',')) ?? 0) + 1);
  return grid.reduce((total, _, c) => total + (rows.get(grid.map((row) => row[c]).join(',')) ?? 0), 0);
}

module.exports = { equalPairs };
