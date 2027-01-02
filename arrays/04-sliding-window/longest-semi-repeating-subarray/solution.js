function longestSubarray(nums, k) {
  const count = new Map();
  let left = 0;
  let repeated = 0;
  let best = 0;
  nums.forEach((x, right) => {
    count.set(x, (count.get(x) ?? 0) + 1);
    if (count.get(x) === 2) repeated++;
    while (repeated > k) {
      const out = nums[left++];
      if (count.get(out) === 2) repeated--;
      count.set(out, count.get(out) - 1);
    }
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { longestSubarray };
