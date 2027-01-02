function minCost(nums, costs) {
  const best = new Array(nums.length).fill(Infinity);
  best[0] = 0;
  const rising = [];
  const falling = [];
  nums.forEach((x, j) => {
    while (rising.length && nums[rising[rising.length - 1]] <= x) best[j] = Math.min(best[j], best[rising.pop()] + costs[j]);
    while (falling.length && nums[falling[falling.length - 1]] > x) best[j] = Math.min(best[j], best[falling.pop()] + costs[j]);
    rising.push(j);
    falling.push(j);
  });
  return best[nums.length - 1];
}

module.exports = { minCost };
