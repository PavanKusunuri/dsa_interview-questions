function minimumSum(nums) {
  const after = [...nums];
  for (let i = nums.length - 2; i >= 0; i--) after[i] = Math.min(after[i], after[i + 1]);
  let before = nums[0];
  let best = Infinity;
  for (let j = 1; j + 1 < nums.length; j++) {
    if (before < nums[j] && after[j + 1] < nums[j]) best = Math.min(best, before + nums[j] + after[j + 1]);
    before = Math.min(before, nums[j]);
  }
  return best === Infinity ? -1 : best;
}

module.exports = { minimumSum };
