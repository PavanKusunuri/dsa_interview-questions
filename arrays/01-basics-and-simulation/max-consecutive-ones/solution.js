function findMaxConsecutiveOnes(nums) {
  let best = 0;
  let run = 0;
  for (const x of nums) {
    run = x ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

module.exports = { findMaxConsecutiveOnes };
