function minMoves(nums) {
  return Math.max(...nums) * nums.length - nums.reduce((a, b) => a + b, 0);
}

module.exports = { minMoves };
