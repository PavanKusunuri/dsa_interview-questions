function maximumScore(nums) {
  let prefix = nums.reduce((a, b) => a + b, 0);
  let smallest = Infinity;
  let best = -Infinity;
  for (let i = nums.length - 1; i > 0; i--) {
    prefix -= nums[i];
    smallest = Math.min(smallest, nums[i]);
    best = Math.max(best, prefix - smallest);
  }
  return best;
}

module.exports = { maximumScore };
