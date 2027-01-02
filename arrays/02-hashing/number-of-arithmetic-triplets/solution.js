function arithmeticTriplets(nums, diff) {
  const have = new Set(nums);
  return nums.filter((x) => have.has(x + diff) && have.has(x + 2 * diff)).length;
}

module.exports = { arithmeticTriplets };
