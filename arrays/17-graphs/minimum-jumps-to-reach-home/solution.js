function minimumJumps(forbidden, a, b, x) {
  const banned = new Set(forbidden);
  const limit = Math.max(x, ...forbidden) + a + b;
  const queue = [[0, 0, 0]];
  const seen = new Set([0]);
  for (const [position, back, jumps] of queue) {
    if (position === x) return jumps;
    const moves = [[position + a, 0]];
    if (!back) moves.push([position - b, 1]);
    for (const [next, isBack] of moves) {
      const key = next * 2 + isBack;
      if (next >= 0 && next <= limit && !banned.has(next) && !seen.has(key)) {
        seen.add(key);
        queue.push([next, isBack, jumps + 1]);
      }
    }
  }
  return -1;
}

module.exports = { minimumJumps };
