function minimumOperations(nums) {
  return nums.filter((x) => x % 3).length;
}

module.exports = { minimumOperations };
