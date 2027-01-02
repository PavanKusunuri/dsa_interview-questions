function findMinimumTime(strength, k) {
  const n = strength.length;
  const best = new Array(1 << n).fill(Infinity);
  best[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    const speed = 1 + k * [...mask.toString(2)].filter((bit) => bit === '1').length;
    strength.forEach((s, i) => {
      if ((mask >> i) & 1) return;
      const key = mask | (1 << i);
      best[key] = Math.min(best[key], best[mask] + Math.ceil(s / speed));
    });
  }
  return best[(1 << n) - 1];
}

module.exports = { findMinimumTime };
