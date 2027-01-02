function minOperations(nums) {
  let total = 0;
  let previous = 0;
  for (const x of nums) {
    previous = Math.max(x, previous + 1);
    total += previous - x;
  }
  return total;
}

module.exports = { minOperations };
