function maximumDifference(nums) {
  let low = nums[0];
  let best = -1;
  for (const x of nums.slice(1)) {
    if (x > low) best = Math.max(best, x - low);
    low = Math.min(low, x);
  }
  return best;
}

module.exports = { maximumDifference };
