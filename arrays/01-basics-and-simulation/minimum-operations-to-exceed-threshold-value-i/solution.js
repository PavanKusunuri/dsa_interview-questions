function minOperations(nums, k) {
  return nums.filter((x) => x < k).length;
}

module.exports = { minOperations };
