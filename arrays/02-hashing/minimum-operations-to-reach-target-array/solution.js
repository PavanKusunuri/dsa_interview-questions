function minOperations(nums, target) {
  return new Set(nums.filter((x, i) => x !== target[i])).size;
}

module.exports = { minOperations };
