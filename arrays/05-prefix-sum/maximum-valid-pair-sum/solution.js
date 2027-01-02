function maxValidPairSum(nums, k) {
  let top = 0;
  let best = 0;
  for (let j = k; j < nums.length; j++) {
    top = Math.max(top, nums[j - k]);
    best = Math.max(best, top + nums[j]);
  }
  return best;
}

module.exports = { maxValidPairSum };
