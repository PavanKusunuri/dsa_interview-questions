function minimumOperations(nums) {
  return new Set(nums.filter((x) => x > 0)).size;
}

module.exports = { minimumOperations };
