function xorBeauty(nums) {
  return nums.reduce((a, b) => a ^ b);
}

module.exports = { xorBeauty };
