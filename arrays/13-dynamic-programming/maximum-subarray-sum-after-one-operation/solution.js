function maxSumAfterOperation(nums) {
  let plain = 0;
  let squared = -Infinity;
  let best = -Infinity;
  for (const x of nums) {
    squared = Math.max(x * x, plain + x * x, squared + x);
    plain = Math.max(x, plain + x);
    best = Math.max(best, squared);
  }
  return best;
}

module.exports = { maxSumAfterOperation };
