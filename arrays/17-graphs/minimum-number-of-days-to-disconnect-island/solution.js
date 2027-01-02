function minDays(grid) {
  const cols = grid[0].length + 1;
  const land = new Set();
  grid.forEach((row, r) => row.forEach((v, c) => v && land.add(r * cols + c)));
  const connected = (removed) => {
    const size = land.size - (removed === null ? 0 : 1);
    if (!size) return false;
    let start;
    for (const cell of land) {
      if (cell !== removed) {
        start = cell;
        break;
      }
    }
    const seen = new Set([start]);
    const stack = [start];
    while (stack.length) {
      const cell = stack.pop();
      for (const next of [cell + cols, cell - cols, cell + 1, cell - 1]) {
        if (next !== removed && land.has(next) && !seen.has(next)) {
          seen.add(next);
          stack.push(next);
        }
      }
    }
    return seen.size === size;
  };
  if (!connected(null)) return 0;
  for (const cell of land) if (!connected(cell)) return 1;
  return 2;
}

module.exports = { minDays };
