function longestSubarray(nums) {
  let left = 0;
  let zeros = 0;
  let best = 0;
  nums.forEach((x, right) => {
    if (x === 0) zeros++;
    while (zeros > 1) if (nums[left++] === 0) zeros--;
    best = Math.max(best, right - left);
  });
  return best;
}

module.exports = { longestSubarray };
