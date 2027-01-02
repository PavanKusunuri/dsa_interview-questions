function findMaximumScore(nums) {
  let best = 0;
  let total = 0;
  for (const x of nums.slice(0, -1)) {
    best = Math.max(best, x);
    total += best;
  }
  return total;
}

module.exports = { findMaximumScore };
