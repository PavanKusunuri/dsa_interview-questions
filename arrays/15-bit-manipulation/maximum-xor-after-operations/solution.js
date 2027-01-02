function maximumXOR(nums) {
  return nums.reduce((a, b) => a | b, 0);
}

module.exports = { maximumXOR };
