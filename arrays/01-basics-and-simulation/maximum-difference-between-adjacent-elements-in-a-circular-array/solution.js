function maxAdjacentDistance(nums) {
  return Math.max(...nums.map((x, i) => Math.abs(x - nums[(i + nums.length - 1) % nums.length])));
}

module.exports = { maxAdjacentDistance };
