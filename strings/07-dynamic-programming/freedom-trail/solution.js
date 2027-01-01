function findRotateSteps(ring, key) {
  const n = ring.length;
  let cost = new Map([[0, 0]]);
  for (const target of key) {
    const next = new Map();
    for (let j = 0; j < n; j++) {
      if (ring[j] !== target) continue;
      let best = Infinity;
      for (const [i, c] of cost) {
        best = Math.min(best, c + Math.min(Math.abs(i - j), n - Math.abs(i - j)));
      }
      next.set(j, best);
    }
    cost = next;
  }
  return Math.min(...cost.values()) + key.length;
}

module.exports = { findRotateSteps };
