function highestPeak(isWater) {
  const height = isWater.map((row) => row.map((v) => (v ? 0 : -1)));
  const queue = [];
  isWater.forEach((row, r) => row.forEach((v, c) => v && queue.push([r, c])));
  for (const [r, c] of queue) {
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (height[i]?.[j] === -1) {
        height[i][j] = height[r][c] + 1;
        queue.push([i, j]);
      }
    }
  }
  return height;
}

module.exports = { highestPeak };
