function maximumJumps(nums, target) {
  const best = new Array(nums.length).fill(-Infinity);
  best[0] = 0;
  for (let j = 1; j < nums.length; j++) {
    for (let i = 0; i < j; i++) {
      if (Math.abs(nums[j] - nums[i]) <= target) best[j] = Math.max(best[j], best[i] + 1);
    }
  }
  return best[nums.length - 1] > 0 ? best[nums.length - 1] : -1;
}

module.exports = { maximumJumps };
