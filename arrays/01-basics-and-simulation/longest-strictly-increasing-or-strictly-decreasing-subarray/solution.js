function longestMonotonicSubarray(nums) {
  let best = 1;
  let up = 1;
  let down = 1;
  for (let i = 1; i < nums.length; i++) {
    up = nums[i] > nums[i - 1] ? up + 1 : 1;
    down = nums[i] < nums[i - 1] ? down + 1 : 1;
    best = Math.max(best, up, down);
  }
  return best;
}

module.exports = { longestMonotonicSubarray };
