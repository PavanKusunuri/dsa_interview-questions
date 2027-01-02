function canSortArray(nums) {
  const bits = (x) => x.toString(2).split('1').length - 1;
  let done = 0;
  let high = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i && bits(nums[i]) !== bits(nums[i - 1])) done = high;
    if (nums[i] < done) return false;
    high = Math.max(high, nums[i]);
  }
  return true;
}

module.exports = { canSortArray };
