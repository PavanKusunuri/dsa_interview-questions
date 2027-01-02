function maximumSubarraySum(nums, k) {
  const count = new Map();
  let window = 0;
  let best = 0;
  nums.forEach((x, i) => {
    count.set(x, (count.get(x) ?? 0) + 1);
    window += x;
    if (i >= k) {
      const old = nums[i - k];
      window -= old;
      count.set(old, count.get(old) - 1);
      if (!count.get(old)) count.delete(old);
    }
    if (count.size === k) best = Math.max(best, window);
  });
  return best;
}

module.exports = { maximumSubarraySum };
