function maxAbsoluteSum(nums) {
  let total = 0;
  let high = 0;
  let low = 0;
  for (const x of nums) {
    total += x;
    high = Math.max(high, total);
    low = Math.min(low, total);
  }
  return high - low;
}

module.exports = { maxAbsoluteSum };
