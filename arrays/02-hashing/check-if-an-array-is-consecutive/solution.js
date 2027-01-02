function isConsecutive(nums) {
  const low = nums.reduce((a, b) => Math.min(a, b));
  const high = nums.reduce((a, b) => Math.max(a, b));
  return new Set(nums).size === nums.length && high - low === nums.length - 1;
}

module.exports = { isConsecutive };
