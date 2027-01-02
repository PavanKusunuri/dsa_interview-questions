function targetIndices(nums, target) {
  const less = nums.filter((x) => x < target).length;
  const equal = nums.filter((x) => x === target).length;
  return Array.from({ length: equal }, (_, i) => less + i);
}

module.exports = { targetIndices };
