function numberOfPaths(grid, k) {
  const MOD = 1000000007;
  const above = grid[0].map(() => new Array(k).fill(0));
  grid.forEach((line, r) => {
    let left = new Array(k).fill(0);
    if (r === 0) left[0] = 1;
    line.forEach((v, c) => {
      const here = new Array(k).fill(0);
      for (let s = 0; s < k; s++) here[(s + v) % k] = (above[c][s] + left[s]) % MOD;
      above[c] = left = here;
    });
  });
  return above[above.length - 1][0];
}

module.exports = { numberOfPaths };
