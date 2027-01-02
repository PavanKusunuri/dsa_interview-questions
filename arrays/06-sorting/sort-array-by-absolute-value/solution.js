function sortByAbsoluteValue(nums) {
  return [...nums].sort((a, b) => Math.abs(a) - Math.abs(b));
}

module.exports = { sortByAbsoluteValue };
