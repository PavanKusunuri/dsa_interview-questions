function singleNumber(nums) {
  const both = nums.reduce((a, b) => a ^ b);
  const bit = both & -both;
  const first = nums.filter((x) => x & bit).reduce((a, b) => a ^ b, 0);
  return [first, both ^ first];
}

module.exports = { singleNumber };
