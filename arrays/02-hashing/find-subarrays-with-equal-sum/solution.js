function findSubarrays(nums) {
  const sums = nums.slice(1).map((x, i) => x + nums[i]);
  return new Set(sums).size < sums.length;
}

module.exports = { findSubarrays };
