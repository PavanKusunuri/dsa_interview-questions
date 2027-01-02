function findPrefixScore(nums) {
  let best = 0;
  let score = 0;
  return nums.map((x) => {
    best = Math.max(best, x);
    score += x + best;
    return score;
  });
}

module.exports = { findPrefixScore };
