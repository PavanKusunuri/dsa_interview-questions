function countMatchingSubarrays(nums, pattern) {
  const signs = nums.slice(1).map((b, i) => Math.sign(b - nums[i]));
  let total = 0;
  for (let i = 0; i + pattern.length <= signs.length; i++) {
    if (pattern.every((p, j) => signs[i + j] === p)) total++;
  }
  return total;
}

module.exports = { countMatchingSubarrays };
