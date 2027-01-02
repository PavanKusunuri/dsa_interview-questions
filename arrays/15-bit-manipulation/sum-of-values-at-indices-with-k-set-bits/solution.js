function sumIndicesWithKSetBits(nums, k) {
  return nums.reduce((total, x, i) => (i.toString(2).split('1').length - 1 === k ? total + x : total), 0);
}

module.exports = { sumIndicesWithKSetBits };
