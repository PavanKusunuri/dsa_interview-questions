function minOperations(s) {
  const n = s.length;
  const codes = [...s + s].map((c) => c.charCodeAt(0) - 97);
  let best = Infinity;
  for (let r = 0; r < n && r < best; r++) {
    let cost = r;
    for (let i = 0; i < n >> 1; i++) {
      const d = Math.abs(codes[r + i] - codes[r + n - 1 - i]);
      cost += Math.min(d, 26 - d);
    }
    best = Math.min(best, cost);
  }
  return best;
}

module.exports = { minOperations };
