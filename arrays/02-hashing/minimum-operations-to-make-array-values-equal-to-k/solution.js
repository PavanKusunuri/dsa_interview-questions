function minOperations(nums, k) {
  return Math.min(...nums) < k ? -1 : new Set(nums.filter((x) => x > k)).size;
}

module.exports = { minOperations };
