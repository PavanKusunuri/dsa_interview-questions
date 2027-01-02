function findDisappearedNumbers(nums, lower, upper) {
  const result = [];
  let expected = lower;
  for (const x of [...new Set(nums)].sort((a, b) => a - b)) {
    if (x < lower || x > upper) continue;
    if (x > expected) result.push([expected, x - 1]);
    expected = x + 1;
  }
  if (expected <= upper) result.push([expected, upper]);
  return result;
}

module.exports = { findDisappearedNumbers };
