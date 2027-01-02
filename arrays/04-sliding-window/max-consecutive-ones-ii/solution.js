function findMaxConsecutiveOnes(nums) {
  let best = 0;
  let start = 0;
  let lastZero = -1;
  nums.forEach((x, i) => {
    if (!x) {
      start = lastZero + 1;
      lastZero = i;
    }
    best = Math.max(best, i - start + 1);
  });
  return best;
}

module.exports = { findMaxConsecutiveOnes };
