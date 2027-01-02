function minElements(nums, limit, goal) {
  const gap = Math.abs(goal - nums.reduce((a, b) => a + b, 0));
  return Math.ceil(gap / limit);
}

module.exports = { minElements };
