function maxSum(nums, m, k) {
  const window = new Map();
  let total = 0;
  let best = 0;
  nums.forEach((x, i) => {
    window.set(x, (window.get(x) ?? 0) + 1);
    total += x;
    if (i >= k) {
      const old = nums[i - k];
      total -= old;
      window.set(old, window.get(old) - 1);
      if (!window.get(old)) window.delete(old);
    }
    if (i >= k - 1 && window.size >= m) best = Math.max(best, total);
  });
  return best;
}

module.exports = { maxSum };
