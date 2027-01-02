function maxIncreasingSubarrays(nums) {
  let best = 0;
  let previous = 0;
  let run = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i && nums[i] > nums[i - 1]) run++;
    else [previous, run] = [run, 1];
    best = Math.max(best, run >> 1, Math.min(previous, run));
  }
  return best;
}

module.exports = { maxIncreasingSubarrays };
