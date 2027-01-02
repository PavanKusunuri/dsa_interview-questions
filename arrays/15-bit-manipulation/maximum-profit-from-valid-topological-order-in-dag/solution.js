function maxProfit(n, edges, score) {
  const need = new Array(n).fill(0);
  for (const [u, v] of edges) need[v] |= 1 << u;
  const best = new Float64Array(1 << n).fill(-1);
  const placed = new Uint8Array(1 << n);
  best[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    if (mask) placed[mask] = placed[mask >> 1] + (mask & 1);
    const value = best[mask];
    if (value < 0) continue;
    const position = placed[mask] + 1;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1 || (mask & need[i]) !== need[i]) continue;
      const key = mask | (1 << i);
      best[key] = Math.max(best[key], value + score[i] * position);
    }
  }
  return best[(1 << n) - 1];
}

module.exports = { maxProfit };
