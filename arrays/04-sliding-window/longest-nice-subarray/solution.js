function longestNiceSubarray(nums) {
  let left = 0;
  let used = 0;
  let best = 0;
  nums.forEach((x, right) => {
    while (used & x) used ^= nums[left++];
    used |= x;
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { longestNiceSubarray };
