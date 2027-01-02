function maxScore(nums) {
  let best = 0;
  let total = 0;
  for (let i = nums.length - 1; i > 0; i--) {
    best = Math.max(best, nums[i]);
    total += best;
  }
  return total;
}

module.exports = { maxScore };
