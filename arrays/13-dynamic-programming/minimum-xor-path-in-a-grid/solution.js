function minCost(grid) {
  const row = grid[0].map(() => new Set());
  grid.forEach((values, i) => {
    let left = new Set();
    values.forEach((v, j) => {
      const here = new Set();
      if (i || j) {
        for (const x of row[j]) here.add(x ^ v);
        for (const x of left) here.add(x ^ v);
      } else here.add(v);
      row[j] = left = here;
    });
  });
  return [...row[row.length - 1]].reduce((a, b) => Math.min(a, b));
}

module.exports = { minCost };
