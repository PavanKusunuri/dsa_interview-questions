function transformArray(nums) {
  return nums.map((x) => x % 2).sort((a, b) => a - b);
}

module.exports = { transformArray };
