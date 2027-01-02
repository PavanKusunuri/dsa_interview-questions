function minimumCost(nums) {
  const [a, b] = nums.slice(1).sort((x, y) => x - y);
  return nums[0] + a + b;
}

module.exports = { minimumCost };
