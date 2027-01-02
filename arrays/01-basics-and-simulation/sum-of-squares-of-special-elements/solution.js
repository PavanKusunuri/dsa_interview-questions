function sumOfSquares(nums) {
  return nums.reduce((total, x, i) => (nums.length % (i + 1) === 0 ? total + x * x : total), 0);
}

module.exports = { sumOfSquares };
