function minMoves(classroom, energy) {
  const m = classroom.length;
  const n = classroom[0].length;
  const litter = new Map();
  let start;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (classroom[r][c] === 'L') litter.set(r * n + c, litter.size);
      else if (classroom[r][c] === 'S') start = [r, c];
    }
  }
  const full = (1 << litter.size) - 1;
  if (!full) return 0;
  const best = new Int16Array((m * n) << litter.size).fill(-1);
  best[(start[0] * n + start[1]) << litter.size] = energy;
  let level = [[...start, 0, energy]];
  for (let moves = 1; level.length; moves++) {
    const following = [];
    for (const [r, c, mask, power] of level) {
      if (!power) continue;
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x < 0 || x >= m || y < 0 || y >= n || classroom[x][y] === 'X') continue;
        const id = x * n + y;
        const grown = mask | (litter.has(id) ? 1 << litter.get(id) : 0);
        if (grown === full) return moves;
        const left = classroom[x][y] === 'R' ? energy : power - 1;
        const key = (id << litter.size) | grown;
        if (left > best[key]) {
          best[key] = left;
          following.push([x, y, grown, left]);
        }
      }
    }
    level = following;
  }
  return -1;
}

module.exports = { minMoves };
