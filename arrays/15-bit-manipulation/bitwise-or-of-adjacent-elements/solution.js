function orArray(nums) {
  return nums.slice(1).map((x, i) => x | nums[i]);
}

module.exports = { orArray };
