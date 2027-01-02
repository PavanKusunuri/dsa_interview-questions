function minimumArrayLength(nums) {
  const low = nums.reduce((a, b) => Math.min(a, b));
  if (nums.some((x) => x % low)) return 1;
  return Math.ceil(nums.filter((x) => x === low).length / 2);
}

module.exports = { minimumArrayLength };
