function numberOfSubmatrices(grid) {
  const balance = new Array(grid[0].length).fill(0);
  const seen = new Array(grid[0].length).fill(0);
  let total = 0;
  for (const row of grid) {
    let difference = 0;
    let xs = 0;
    row.forEach((v, c) => {
      if (v === 'X') {
        balance[c]++;
        seen[c]++;
      } else if (v === 'Y') balance[c]--;
      difference += balance[c];
      xs += seen[c];
      if (!difference && xs) total++;
    });
  }
  return total;
}

module.exports = { numberOfSubmatrices };
