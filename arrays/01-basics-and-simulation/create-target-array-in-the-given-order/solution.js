function createTargetArray(nums, index) {
  const result = [];
  nums.forEach((x, i) => result.splice(index[i], 0, x));
  return result;
}

module.exports = { createTargetArray };
