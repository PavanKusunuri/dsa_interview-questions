function countElements(nums) {
  const low = Math.min(...nums);
  const high = Math.max(...nums);
  return nums.filter((x) => low < x && x < high).length;
}

module.exports = { countElements };
