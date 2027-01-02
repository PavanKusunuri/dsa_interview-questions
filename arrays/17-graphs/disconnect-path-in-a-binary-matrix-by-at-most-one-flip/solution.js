function isPossibleToCutPath(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  if (rows * cols === 1) return false;
  const open = grid.map((row) => [...row]);
  const walk = () => {
    const stack = [[0, 0]];
    while (stack.length) {
      const [r, c] = stack[stack.length - 1];
      let moved = false;
      for (const [x, y] of [[r + 1, c], [r, c + 1]]) {
        if (x === rows - 1 && y === cols - 1) {
          for (const [a, b] of stack.slice(1)) open[a][b] = 0;
          return true;
        }
        if (open[x]?.[y]) {
          stack.push([x, y]);
          moved = true;
          break;
        }
      }
      if (!moved) {
        open[r][c] = 0; // dead end
        stack.pop();
      }
    }
    return false;
  };
  return !(walk() && walk());
}

module.exports = { isPossibleToCutPath };
