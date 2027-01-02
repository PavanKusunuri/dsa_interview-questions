function isGood(nums) {
  const n = nums.length - 1;
  return [...nums].sort((a, b) => a - b).every((x, i) => x === Math.min(i + 1, n));
}

module.exports = { isGood };
