function maximumScore(nums, k) {
  let i = k;
  let j = k;
  let low = nums[k];
  let best = low;
  while (i > 0 || j < nums.length - 1) {
    if (i === 0 || (j < nums.length - 1 && nums[j + 1] > nums[i - 1])) low = Math.min(low, nums[++j]);
    else low = Math.min(low, nums[--i]);
    best = Math.max(best, low * (j - i + 1));
  }
  return best;
}

module.exports = { maximumScore };
