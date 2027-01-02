function countPathsWithXorValue(grid, k) {
  const above = grid[0].map(() => new Array(16).fill(0));
  let last;
  grid.forEach((row, r) => {
    let left = new Array(16).fill(0);
    row.forEach((v, c) => {
      const here = new Array(16).fill(0);
      if (r === 0 && c === 0) here[v] = 1;
      else for (let x = 0; x < 16; x++) here[x ^ v] = (left[x] + above[c][x]) % 1000000007;
      above[c] = left = here;
      last = here;
    });
  });
  return last[k];
}

module.exports = { countPathsWithXorValue };
