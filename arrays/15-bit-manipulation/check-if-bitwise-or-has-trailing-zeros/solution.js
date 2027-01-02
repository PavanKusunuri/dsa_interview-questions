function hasTrailingZeros(nums) {
  return nums.filter((x) => x % 2 === 0).length >= 2;
}

module.exports = { hasTrailingZeros };
