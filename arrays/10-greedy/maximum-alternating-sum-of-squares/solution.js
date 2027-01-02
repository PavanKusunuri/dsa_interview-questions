function maxAlternatingSum(nums) {
  const squares = nums.map((x) => x * x).sort((a, b) => b - a);
  const half = Math.ceil(nums.length / 2);
  return squares.reduce((total, x, i) => total + (i < half ? x : -x), 0);
}

module.exports = { maxAlternatingSum };
