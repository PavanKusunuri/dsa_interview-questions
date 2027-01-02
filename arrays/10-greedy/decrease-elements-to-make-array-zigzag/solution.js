function movesToMakeZigzag(nums) {
  const cost = [0, 0];
  nums.forEach((x, i) => {
    const low = Math.min(nums[i - 1] ?? Infinity, nums[i + 1] ?? Infinity);
    cost[i % 2] += Math.max(0, x - low + 1);
  });
  return Math.min(...cost);
}

module.exports = { movesToMakeZigzag };
