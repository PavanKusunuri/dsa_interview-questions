function minMoves(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const portals = new Map();
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const ch = matrix[r][c];
      if (ch === '.' || ch === '#') continue;
      if (!portals.has(ch)) portals.set(ch, []);
      portals.get(ch).push([r, c]);
    }
  }
  const distance = Array.from({ length: m }, () => new Array(n).fill(Infinity));
  distance[0][0] = 0;
  let level = [[0, 0]];
  for (let d = 0; level.length; d++) {
    const next = [];
    for (const [r, c] of level) {
      if (distance[r][c] < d) continue;
      if (r === m - 1 && c === n - 1) return d;
      for (const [x, y] of portals.get(matrix[r][c]) ?? []) {
        if (d < distance[x][y]) {
          distance[x][y] = d;
          level.push([x, y]);
        }
      }
      portals.delete(matrix[r][c]);
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x < 0 || x >= m || y < 0 || y >= n || matrix[x][y] === '#' || d + 1 >= distance[x][y]) continue;
        distance[x][y] = d + 1;
        next.push([x, y]);
      }
    }
    level = next;
  }
  return -1;
}

module.exports = { minMoves };
