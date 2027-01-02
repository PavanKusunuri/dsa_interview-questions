function minMoves(nums) {
  const low = nums.reduce((a, b) => Math.min(a, b));
  return nums.reduce((total, x) => total + x - low, 0);
}

module.exports = { minMoves };
