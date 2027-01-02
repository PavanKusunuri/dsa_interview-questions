function kConcatenationMaxSum(arr, k) {
  let best = 0;
  let current = 0;
  for (let copy = 0; copy < Math.min(k, 2); copy++) {
    for (const x of arr) {
      current = Math.max(0, current + x);
      best = Math.max(best, current);
    }
  }
  const total = arr.reduce((a, b) => a + b, 0);
  let result = BigInt(best);
  if (k > 2 && total > 0) result += BigInt(k - 2) * BigInt(total);
  return Number(result % 1000000007n);
}

module.exports = { kConcatenationMaxSum };
