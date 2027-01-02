function pivotArray(nums, pivot) {
  return [
    ...nums.filter((x) => x < pivot),
    ...nums.filter((x) => x === pivot),
    ...nums.filter((x) => x > pivot),
  ];
}

module.exports = { pivotArray };
