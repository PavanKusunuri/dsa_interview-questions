function arrayPairSum(nums) {
  return [...nums].sort((a, b) => a - b).reduce((total, x, i) => (i % 2 ? total : total + x), 0);
}

module.exports = { arrayPairSum };
