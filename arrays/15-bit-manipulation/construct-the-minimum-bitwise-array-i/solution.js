function minBitwiseArray(nums) {
  return nums.map((p) => (p === 2 ? -1 : p - (((p + 1) & -(p + 1)) >> 1)));
}

module.exports = { minBitwiseArray };
