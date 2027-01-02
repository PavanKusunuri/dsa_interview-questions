function findMissingRanges(nums, lower, upper) {
  const result = [];
  let expected = lower;
  for (const x of nums) {
    if (x > expected) result.push([expected, x - 1]);
    expected = x + 1;
  }
  if (expected <= upper) result.push([expected, upper]);
  return result;
}

module.exports = { findMissingRanges };
