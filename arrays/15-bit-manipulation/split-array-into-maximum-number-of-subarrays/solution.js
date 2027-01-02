function maxSubarrays(nums) {
  let current = -1;
  let pieces = 0;
  for (const x of nums) {
    current &= x;
    if (!current) {
      pieces++;
      current = -1;
    }
  }
  return Math.max(1, pieces);
}

module.exports = { maxSubarrays };
