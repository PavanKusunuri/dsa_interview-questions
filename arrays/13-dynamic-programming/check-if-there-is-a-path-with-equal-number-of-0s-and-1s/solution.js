function isThereAPath(grid) {
  const length = grid.length + grid[0].length - 1;
  if (length % 2) return false;
  const low = grid[0].map(() => Infinity);
  const high = grid[0].map(() => -Infinity);
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!r && !c) {
        low[c] = high[c] = v;
        return;
      }
      low[c] = Math.min(low[c], c ? low[c - 1] : Infinity) + v;
      high[c] = Math.max(high[c], c ? high[c - 1] : -Infinity) + v;
    }),
  );
  const half = length / 2;
  return low[low.length - 1] <= half && half <= high[high.length - 1];
}

module.exports = { isThereAPath };
