function smallestSubarrays(nums) {
  const nearest = new Array(31).fill(0);
  const result = new Array(nums.length).fill(0);
  for (let i = nums.length - 1; i >= 0; i--) {
    for (let bit = 0; bit < 31; bit++) if ((nums[i] >> bit) & 1) nearest[bit] = i;
    result[i] = Math.max(1, Math.max(...nearest) - i + 1);
  }
  return result;
}

module.exports = { smallestSubarrays };
