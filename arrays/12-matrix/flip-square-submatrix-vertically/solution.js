function reverseSubmatrix(grid, x, y, k) {
  const result = grid.map((row) => [...row]);
  for (let i = 0; i < k; i++) result[x + i].splice(y, k, ...grid[x + k - 1 - i].slice(y, y + k));
  return result;
}

module.exports = { reverseSubmatrix };
