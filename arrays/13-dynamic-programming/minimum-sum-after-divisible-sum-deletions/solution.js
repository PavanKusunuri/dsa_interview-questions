function minArraySum(nums, k) {
  const cheapest = new Map([[0, 0]]);
  let best = 0;
  let remainder = 0;
  for (const x of nums) {
    remainder = (remainder + x) % k;
    best = Math.min(best + x, cheapest.get(remainder) ?? Infinity);
    cheapest.set(remainder, best);
  }
  return best;
}

module.exports = { minArraySum };
