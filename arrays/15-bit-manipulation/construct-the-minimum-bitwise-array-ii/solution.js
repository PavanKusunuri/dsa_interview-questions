function minBitwiseArray(nums) {
  return nums.map((p) => (p === 2 ? -1 : p - (~p & (p + 1)) / 2));
}

module.exports = { minBitwiseArray };
