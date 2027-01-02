function minCost(nums, k) {
  const n = nums.length;
  const best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let i = 0; i < n; i++) {
    const count = new Array(n).fill(0);
    let repeated = 0;
    for (let j = i; j < n; j++) {
      const c = ++count[nums[j]];
      if (c > 1) repeated += c === 2 ? 2 : 1;
      best[j + 1] = Math.min(best[j + 1], best[i] + k + repeated);
    }
  }
  return best[n];
}

module.exports = { minCost };
