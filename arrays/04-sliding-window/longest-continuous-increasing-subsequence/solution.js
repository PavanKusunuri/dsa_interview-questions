function findLengthOfLCIS(nums) {
  let best = 0;
  let run = 0;
  for (let i = 0; i < nums.length; i++) {
    run = i && nums[i] > nums[i - 1] ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}

module.exports = { findLengthOfLCIS };
