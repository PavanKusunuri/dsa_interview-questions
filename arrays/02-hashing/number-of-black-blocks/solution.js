function countBlackBlocks(m, n, coordinates) {
  const blocks = new Map();
  for (const [x, y] of coordinates) {
    for (const i of [x - 1, x]) {
      for (const j of [y - 1, y]) {
        if (i < 0 || i >= m - 1 || j < 0 || j >= n - 1) continue;
        const key = i * n + j;
        blocks.set(key, (blocks.get(key) ?? 0) + 1);
      }
    }
  }
  const result = [(m - 1) * (n - 1) - blocks.size, 0, 0, 0, 0];
  for (const black of blocks.values()) result[black]++;
  return result;
}

module.exports = { countBlackBlocks };
