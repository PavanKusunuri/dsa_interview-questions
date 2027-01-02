function countSubmatrices(grid, k) {
  const columns = new Array(grid[0].length).fill(0);
  let total = 0;
  for (const row of grid) {
    let running = 0;
    row.forEach((v, c) => {
      columns[c] += v;
      running += columns[c];
      if (running <= k) total++;
    });
  }
  return total;
}

module.exports = { countSubmatrices };
