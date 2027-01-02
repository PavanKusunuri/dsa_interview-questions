function minimumMoves(grid) {
  const n = grid.length;
  const free = (r, c) => r < n && c < n && !grid[r][c];
  const goal = ((n - 1) * n + n - 2) * 2;
  const queue = [[0, 0, 0, 0]]; // row, column, 0 = horizontal, moves
  const seen = new Set([0]);
  for (const [r, c, vertical, moves] of queue) {
    if ((r * n + c) * 2 + vertical === goal) return moves;
    const [hr, hc] = vertical ? [r + 1, c] : [r, c + 1];
    const following = [];
    if (free(r, c + 1) && free(hr, hc + 1)) following.push([r, c + 1, vertical]);
    if (free(r + 1, c) && free(hr + 1, hc)) following.push([r + 1, c, vertical]);
    if (vertical && free(r, c + 1) && free(r + 1, c + 1)) following.push([r, c, 0]);
    if (!vertical && free(r + 1, c) && free(r + 1, c + 1)) following.push([r, c, 1]);
    for (const [i, j, v] of following) {
      const key = (i * n + j) * 2 + v;
      if (!seen.has(key)) {
        seen.add(key);
        queue.push([i, j, v, moves + 1]);
      }
    }
  }
  return -1;
}

module.exports = { minimumMoves };
