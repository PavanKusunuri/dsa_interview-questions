function maximumScore(nums, multipliers) {
  const n = nums.length;
  const m = multipliers.length;
  const best = new Array(m + 1).fill(0);
  for (let i = m - 1; i >= 0; i--) {
    const x = multipliers[i];
    for (let left = 0; left <= i; left++) {
      best[left] = Math.max(x * nums[left] + best[left + 1], x * nums[n - 1 - (i - left)] + best[left]);
    }
  }
  return best[0];
}

module.exports = { maximumScore };
