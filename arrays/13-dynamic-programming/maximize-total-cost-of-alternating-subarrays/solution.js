function maximumTotalCost(nums) {
  let added = nums[0];
  let removed = -Infinity;
  for (const x of nums.slice(1)) [added, removed] = [Math.max(added, removed) + x, added - x];
  return Math.max(added, removed);
}

module.exports = { maximumTotalCost };
