function isIdealPermutation(nums) {
  return nums.every((x, i) => Math.abs(x - i) <= 1);
}

module.exports = { isIdealPermutation };
