function canBeIncreasing(nums) {
  const risingWithout = (skip) => {
    const a = nums.filter((_, i) => i !== skip);
    return a.every((x, i) => !i || a[i - 1] < x);
  };
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] <= nums[i - 1]) return risingWithout(i) || risingWithout(i - 1);
  }
  return true;
}

module.exports = { canBeIncreasing };
