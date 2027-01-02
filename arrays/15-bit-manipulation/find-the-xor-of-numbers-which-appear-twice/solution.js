function duplicateNumbersXOR(nums) {
  const seen = new Set();
  let result = 0;
  for (const x of nums) {
    if (seen.has(x)) result ^= x;
    seen.add(x);
  }
  return result;
}

module.exports = { duplicateNumbersXOR };
