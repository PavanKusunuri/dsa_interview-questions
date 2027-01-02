function hasValidPath(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const [left, right, up, down] = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  const opens = [null, [left, right], [up, down], [left, down], [right, down], [left, up], [right, up]];
  const stack = [[0, 0]];
  const seen = new Set([0]);
  while (stack.length) {
    const [r, c] = stack.pop();
    if (r === rows - 1 && c === cols - 1) return true;
    for (const [dr, dc] of opens[grid[r][c]]) {
      const i = r + dr;
      const j = c + dc;
      if (i < 0 || i >= rows || j < 0 || j >= cols || seen.has(i * cols + j)) continue;
      if (!opens[grid[i][j]].some(([a, b]) => a === -dr && b === -dc)) continue;
      seen.add(i * cols + j);
      stack.push([i, j]);
    }
  }
  return false;
}

module.exports = { hasValidPath };
