function maximumSubarraySum(nums, k) {
  const lowest = new Map();
  let prefix = 0;
  let best = -Infinity;
  for (const x of nums) {
    lowest.set(x, Math.min(lowest.get(x) ?? Infinity, prefix));
    prefix += x;
    for (const partner of [x - k, x + k]) {
      if (lowest.has(partner)) best = Math.max(best, prefix - lowest.get(partner));
    }
  }
  return best === -Infinity ? 0 : best;
}

module.exports = { maximumSubarraySum };
