function shortestPathAllKeys(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let want = 0;
  let start = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = grid[r][c];
      if (ch === '@') start = r * cols + c;
      else if (ch >= 'a' && ch <= 'z') want |= 1 << (ch.charCodeAt(0) - 97);
    }
  }
  let frontier = [[start, 0]];
  const seen = new Set([start * 64]);
  for (let steps = 0; frontier.length; steps++) {
    const following = [];
    for (const [cell, keys] of frontier) {
      if (keys === want) return steps;
      const r = Math.floor(cell / cols);
      const c = cell % cols;
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        const ch = grid[i]?.[j];
        if (ch === undefined || ch === '#') continue;
        let held = keys;
        if (ch >= 'A' && ch <= 'Z' && !((keys >> (ch.charCodeAt(0) - 65)) & 1)) continue;
        if (ch >= 'a' && ch <= 'z') held |= 1 << (ch.charCodeAt(0) - 97);
        const id = (i * cols + j) * 64 + held;
        if (!seen.has(id)) {
          seen.add(id);
          following.push([i * cols + j, held]);
        }
      }
    }
    frontier = following;
  }
  return -1;
}

module.exports = { shortestPathAllKeys };
