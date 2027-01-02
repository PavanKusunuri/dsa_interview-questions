function isMiddleElementUnique(nums) {
  const middle = nums[nums.length >> 1];
  return nums.filter((x) => x === middle).length === 1;
}

module.exports = { isMiddleElementUnique };
