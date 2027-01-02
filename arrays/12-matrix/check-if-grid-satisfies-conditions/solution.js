function satisfiesConditions(grid) {
  return (
    grid.every((row) => row.every((x, c) => x === grid[0][c])) && grid[0].every((x, c) => c === 0 || x !== grid[0][c - 1])
  );
}

module.exports = { satisfiesConditions };
