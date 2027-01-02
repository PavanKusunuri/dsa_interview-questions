function minPushBox(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const at = {};
  grid.forEach((row, r) => row.forEach((ch, c) => (at[ch] = r * cols + c)));
  const open = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] !== '#';
  const size = rows * cols;
  let frontier = [at.B * size + at.S];
  const seen = new Set();
  for (let pushes = 0; frontier.length; pushes++) {
    const following = [];
    while (frontier.length) {
      const state = frontier.pop();
      if (seen.has(state)) continue;
      seen.add(state);
      const box = Math.floor(state / size);
      const player = state % size;
      if (box === at.T) return pushes;
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const r = Math.floor(player / cols) + dr;
        const c = (player % cols) + dc;
        if (!open(r, c)) continue;
        const cell = r * cols + c;
        if (cell !== box) frontier.push(box * size + cell);
        else if (open(r + dr, c + dc)) following.push(((r + dr) * cols + c + dc) * size + cell);
      }
    }
    frontier = following;
  }
  return -1;
}

module.exports = { minPushBox };
