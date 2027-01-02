function canSplitArray(nums, m) {
  return nums.length <= 2 || nums.some((x, i) => i > 0 && x + nums[i - 1] >= m);
}

module.exports = { canSplitArray };
