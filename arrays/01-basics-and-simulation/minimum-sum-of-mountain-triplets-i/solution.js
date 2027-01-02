function minimumSum(nums) {
  let best = Infinity;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        if (nums[i] < nums[j] && nums[k] < nums[j]) best = Math.min(best, nums[i] + nums[j] + nums[k]);
      }
    }
  }
  return best === Infinity ? -1 : best;
}

module.exports = { minimumSum };
