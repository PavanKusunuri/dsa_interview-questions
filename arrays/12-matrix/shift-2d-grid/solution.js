function shiftGrid(grid, k) {
  const n = grid[0].length;
  const flat = grid.flat();
  k %= flat.length;
  const shifted = [...flat.slice(flat.length - k), ...flat.slice(0, flat.length - k)];
  return grid.map((_, r) => shifted.slice(r * n, (r + 1) * n));
}

module.exports = { shiftGrid };
