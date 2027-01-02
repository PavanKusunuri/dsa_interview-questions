function cherryPickup(grid) {
  const cols = grid[0].length;
  let states = new Map([[cols - 1, grid[0][0] + grid[0][cols - 1]]]);
  for (let r = 1; r < grid.length; r++) {
    const row = grid[r];
    const following = new Map();
    for (const [key, total] of states) {
      const a = Math.floor(key / cols);
      const b = key % cols;
      for (let x = Math.max(0, a - 1); x <= Math.min(cols - 1, a + 1); x++) {
        for (let y = Math.max(0, b - 1); y <= Math.min(cols - 1, b + 1); y++) {
          const value = total + row[x] + (x !== y ? row[y] : 0);
          const next = x * cols + y;
          if (value > (following.get(next) ?? -1)) following.set(next, value);
        }
      }
    }
    states = following;
  }
  return Math.max(...states.values());
}

module.exports = { cherryPickup };
