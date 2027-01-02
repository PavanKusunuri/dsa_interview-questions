function orangesRotting(grid) {
  let queue = [];
  let fresh = 0;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === 2) queue.push([r, c]);
      if (v === 1) fresh++;
    })
  );
  let minutes = 0;
  while (queue.length && fresh) {
    minutes++;
    const following = [];
    for (const [r, c] of queue) {
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (grid[i]?.[j] === 1) {
          grid[i][j] = 2;
          fresh--;
          following.push([i, j]);
        }
      }
    }
    queue = following;
  }
  return fresh ? -1 : minutes;
}

module.exports = { orangesRotting };
