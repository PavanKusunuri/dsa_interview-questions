function specialGrid(n) {
  let grid = [[0]];
  for (let level = 0; level < n; level++) {
    const size = 4 ** level;
    const top = grid.map((row) => [...row.map((v) => v + 3 * size), ...row]);
    const bottom = grid.map((row) => [...row.map((v) => v + 2 * size), ...row.map((v) => v + size)]);
    grid = [...top, ...bottom];
  }
  return grid;
}

module.exports = { specialGrid };
