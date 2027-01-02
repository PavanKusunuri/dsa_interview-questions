function maxSumDistinctTriplet(x, y) {
  const best = new Map();
  x.forEach((a, i) => best.set(a, Math.max(best.get(a) ?? 0, y[i])));
  if (best.size < 3) return -1;
  const [a, b, c] = [...best.values()].sort((p, q) => q - p);
  return a + b + c;
}

module.exports = { maxSumDistinctTriplet };
