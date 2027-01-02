function minOperations(nums, x) {
  const want = nums.reduce((a, b) => a + b, 0) - x;
  if (want < 0) return -1;
  let best = -1;
  let total = 0;
  for (let right = 0, left = 0; right < nums.length; right++) {
    total += nums[right];
    while (total > want) total -= nums[left++];
    if (total === want) best = Math.max(best, right - left + 1);
  }
  return best < 0 ? -1 : nums.length - best;
}

module.exports = { minOperations };
