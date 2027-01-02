function nearestExit(maze, entrance) {
  const rows = maze.length;
  const cols = maze[0].length;
  const queue = [[entrance[0], entrance[1], 0]];
  const seen = new Set([entrance[0] * cols + entrance[1]]);
  for (const [r, c, steps] of queue) {
    if (steps && (r === 0 || r === rows - 1 || c === 0 || c === cols - 1)) return steps;
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (maze[i]?.[j] === '.' && !seen.has(i * cols + j)) {
        seen.add(i * cols + j);
        queue.push([i, j, steps + 1]);
      }
    }
  }
  return -1;
}

module.exports = { nearestExit };
