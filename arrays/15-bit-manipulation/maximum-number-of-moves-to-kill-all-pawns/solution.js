function maxMoves(kx, ky, positions) {
  const spots = [...positions, [kx, ky]];
  const n = positions.length;
  const steps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const distances = ([sx, sy]) => {
    const seen = new Array(2500).fill(-1);
    seen[sx * 50 + sy] = 0;
    const queue = [[sx, sy]];
    for (const [x, y] of queue) {
      for (const [dx, dy] of steps) {
        const a = x + dx;
        const b = y + dy;
        if (a < 0 || a >= 50 || b < 0 || b >= 50 || seen[a * 50 + b] >= 0) continue;
        seen[a * 50 + b] = seen[x * 50 + y] + 1;
        queue.push([a, b]);
      }
    }
    return spots.map(([a, b]) => seen[a * 50 + b]);
  };
  const table = spots.map(distances);
  const memo = new Map();
  const play = (mask, at, alice) => {
    if (!mask) return 0;
    const key = mask * 16 + at;
    if (memo.has(key)) return memo.get(key);
    let best = alice ? -Infinity : Infinity;
    for (let j = 0; j < n; j++) {
      if (!((mask >> j) & 1)) continue;
      const value = table[at][j] + play(mask ^ (1 << j), j, !alice);
      best = alice ? Math.max(best, value) : Math.min(best, value);
    }
    memo.set(key, best);
    return best;
  };
  return play((1 << n) - 1, n, true);
}

module.exports = { maxMoves };
