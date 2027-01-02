function getMaximumGenerated(n) {
  const nums = [0, 1];
  for (let i = 2; i <= n; i++) nums.push(nums[i >> 1] + (i % 2 ? nums[(i >> 1) + 1] : 0));
  return Math.max(...nums.slice(0, n + 1));
}

module.exports = { getMaximumGenerated };
