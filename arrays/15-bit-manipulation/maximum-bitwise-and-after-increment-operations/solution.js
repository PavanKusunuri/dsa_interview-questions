function maximumAND(nums, k, m) {
  let best = 0;
  const costs = new Float64Array(nums.length);
  for (let bit = 30; bit >= 0; bit--) {
    const want = best | (1 << bit);
    nums.forEach((x, i) => {
      const missing = want & ~x;
      if (!missing) {
        costs[i] = 0;
        return;
      }
      const h = 31 - Math.clz32(missing);
      costs[i] = ((((x >> h) | 1) << h) | (want & ((1 << h) - 1))) - x;
    });
    costs.sort();
    let total = 0;
    for (let i = 0; i < m; i++) total += costs[i];
    if (total <= k) best = want;
  }
  return best;
}

module.exports = { maximumAND };
