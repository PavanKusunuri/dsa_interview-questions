function minSizeSubarray(nums, target) {
  const n = nums.length;
  const sum = nums.reduce((a, b) => a + b, 0);
  const copies = Math.floor(target / sum);
  const rest = target % sum;
  if (!rest) return copies * n;
  let best = Infinity;
  let total = 0;
  let left = 0;
  for (let right = 0; right < 2 * n; right++) {
    total += nums[right % n];
    while (total > rest) total -= nums[left++ % n];
    if (total === rest) best = Math.min(best, right - left + 1);
  }
  return best === Infinity ? -1 : copies * n + best;
}

module.exports = { minSizeSubarray };
