function isMonotonic(nums) {
  return (
    nums.every((x, i) => !i || nums[i - 1] <= x) || nums.every((x, i) => !i || nums[i - 1] >= x)
  );
}

module.exports = { isMonotonic };
