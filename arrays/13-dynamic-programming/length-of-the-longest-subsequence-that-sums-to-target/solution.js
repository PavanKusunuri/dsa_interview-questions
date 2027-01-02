function lengthOfLongestSubsequence(nums, target) {
  const best = new Array(target + 1).fill(-Infinity);
  best[0] = 0;
  for (const x of nums) {
    for (let s = target; s >= x; s--) best[s] = Math.max(best[s], best[s - x] + 1);
  }
  return best[target] > 0 ? best[target] : -1;
}

module.exports = { lengthOfLongestSubsequence };
