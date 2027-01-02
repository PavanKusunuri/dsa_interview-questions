function hasIncreasingSubarrays(nums, k) {
  let previous = 0;
  let run = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i && nums[i] > nums[i - 1]) run++;
    else [previous, run] = [run, 1];
    if (run >= 2 * k || Math.min(previous, run) >= k) return true;
  }
  return false;
}

module.exports = { hasIncreasingSubarrays };
