function longestSubarray(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  let best = 0;
  let run = 0;
  for (const x of nums) {
    run = x === top ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

module.exports = { longestSubarray };
