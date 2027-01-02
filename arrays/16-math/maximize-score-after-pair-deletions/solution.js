function maxScore(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  let smallest = Infinity;
  if (nums.length % 2) for (const x of nums) smallest = Math.min(smallest, x);
  else for (let i = 1; i < nums.length; i++) smallest = Math.min(smallest, nums[i - 1] + nums[i]);
  return total - smallest;
}

module.exports = { maxScore };
