function maximumProduct(nums, m) {
  let low = Infinity;
  let high = -Infinity;
  let best = -Infinity;
  for (let i = m - 1; i < nums.length; i++) {
    const first = nums[i - m + 1];
    low = Math.min(low, first);
    high = Math.max(high, first);
    best = Math.max(best, nums[i] * low, nums[i] * high);
  }
  return best + 0;
}

module.exports = { maximumProduct };
