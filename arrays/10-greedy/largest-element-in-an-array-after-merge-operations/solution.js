function maxArrayValue(nums) {
  let total = 0;
  for (let i = nums.length - 1; i >= 0; i--) total = nums[i] <= total ? total + nums[i] : nums[i];
  return total;
}

module.exports = { maxArrayValue };
