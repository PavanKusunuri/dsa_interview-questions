function findBall(grid) {
  const n = grid[0].length;
  const drop = (c) => {
    for (const row of grid) {
      const d = row[c];
      if (c + d < 0 || c + d >= n || row[c + d] !== d) return -1;
      c += d;
    }
    return c;
  };
  return grid[0].map((_, c) => drop(c));
}

module.exports = { findBall };
