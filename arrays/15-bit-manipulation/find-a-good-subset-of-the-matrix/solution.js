function goodSubsetofBinaryMatrix(grid) {
  const first = new Map();
  for (let i = 0; i < grid.length; i++) {
    const mask = grid[i].reduce((m, bit, j) => m | (bit << j), 0);
    if (!mask) return [i];
    if (!first.has(mask)) first.set(mask, i);
  }
  for (const [a, i] of first) {
    for (const [b, j] of first) if (!(a & b)) return [i, j].sort((x, y) => x - y);
  }
  return [];
}

module.exports = { goodSubsetofBinaryMatrix };
