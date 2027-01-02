function minMoves2(nums) {
  const median = [...nums].sort((a, b) => a - b)[nums.length >> 1];
  return nums.reduce((total, x) => total + Math.abs(x - median), 0);
}

module.exports = { minMoves2 };
