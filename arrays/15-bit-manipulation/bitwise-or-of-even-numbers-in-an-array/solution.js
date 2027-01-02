function evenNumberBitwiseORs(nums) {
  return nums.reduce((a, x) => (x % 2 ? a : a | x), 0);
}

module.exports = { evenNumberBitwiseORs };
