function maxScore(nums, x) {
  const best = [-Infinity, -Infinity];
  best[nums[0] % 2] = nums[0];
  for (const v of nums.slice(1)) {
    const p = v % 2;
    best[p] = Math.max(best[p], best[1 - p] - x) + v;
  }
  return Math.max(...best);
}

module.exports = { maxScore };
