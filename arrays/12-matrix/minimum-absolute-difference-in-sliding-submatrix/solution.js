function minAbsDiff(grid, k) {
  const smallest = (r, c) => {
    const found = new Set();
    for (let x = r; x < r + k; x++) for (let y = c; y < c + k; y++) found.add(grid[x][y]);
    const values = [...found].sort((a, b) => a - b);
    let best = Infinity;
    for (let i = 1; i < values.length; i++) best = Math.min(best, values[i] - values[i - 1]);
    return best === Infinity ? 0 : best;
  };
  return Array.from({ length: grid.length - k + 1 }, (_, r) =>
    Array.from({ length: grid[0].length - k + 1 }, (_, c) => smallest(r, c)),
  );
}

module.exports = { minAbsDiff };
