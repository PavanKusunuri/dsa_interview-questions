function isArraySpecial(nums) {
  return nums.every((x, i) => i === 0 || (x + nums[i - 1]) % 2 === 1);
}

module.exports = { isArraySpecial };
