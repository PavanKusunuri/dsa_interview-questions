function maxSubarrayLength(nums, k) {
  const count = new Map();
  let left = 0;
  let best = 0;
  nums.forEach((x, right) => {
    count.set(x, (count.get(x) ?? 0) + 1);
    while (count.get(x) > k) count.set(nums[left], count.get(nums[left++]) - 1);
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { maxSubarrayLength };
