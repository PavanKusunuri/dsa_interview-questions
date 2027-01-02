function minCost(nums, cost) {
  const order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
  const half = cost.reduce((a, b) => a + b, 0) / 2;
  let running = 0;
  let target = 0;
  for (const i of order) {
    running += cost[i];
    target = nums[i];
    if (running >= half) break;
  }
  return nums.reduce((total, x, i) => total + Math.abs(x - target) * cost[i], 0);
}

module.exports = { minCost };
