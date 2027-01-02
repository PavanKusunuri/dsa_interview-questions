function maxSubarraySum(nums, k) {
  const lowest = new Array(k).fill(Infinity);
  lowest[k - 1] = 0;
  let best = -Infinity;
  let total = 0;
  nums.forEach((x, i) => {
    total += x;
    const r = i % k;
    best = Math.max(best, total - lowest[r]);
    lowest[r] = Math.min(lowest[r], total);
  });
  return best;
}

module.exports = { maxSubarraySum };
