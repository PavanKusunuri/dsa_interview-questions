function countGoodRotations(nums) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  let window = nums.slice(0, n / 2).reduce((a, b) => a + b, 0);
  let good = 0;
  for (let i = 0; i < n; i++) {
    if (2 * window > total) good++;
    window += nums[(i + n / 2) % n] - nums[i];
  }
  return good;
}

module.exports = { countGoodRotations };
