function maximumCostSubstring(s, chars, vals) {
  const value = new Map([...chars].map((c, i) => [c, vals[i]]));
  let best = 0;
  let current = 0;
  for (const c of s) {
    current = Math.max(0, current + (value.get(c) ?? c.charCodeAt(0) - 96));
    best = Math.max(best, current);
  }
  return best;
}

module.exports = { maximumCostSubstring };
