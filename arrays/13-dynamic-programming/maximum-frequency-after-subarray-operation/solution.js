function maxFrequency(nums, k) {
  const gain = new Map();
  const floor = new Map();
  let total = 0;
  let best = 0;
  for (const x of nums) {
    if (x === k) {
      total++;
      continue;
    }
    const current = Math.max((gain.get(x) ?? 0) - (total - (floor.get(x) ?? 0)), 0) + 1;
    gain.set(x, current);
    floor.set(x, total);
    best = Math.max(best, current);
  }
  return total + best;
}

module.exports = { maxFrequency };
