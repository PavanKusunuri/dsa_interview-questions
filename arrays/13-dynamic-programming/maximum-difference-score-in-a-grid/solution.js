function maxScore(grid) {
  const above = new Array(grid[0].length).fill(Infinity);
  let best = -Infinity;
  for (const row of grid) {
    let left = Infinity;
    row.forEach((v, c) => {
      const start = Math.min(left, above[c]);
      best = Math.max(best, v - start);
      left = above[c] = Math.min(start, v);
    });
  }
  return best;
}

module.exports = { maxScore };
