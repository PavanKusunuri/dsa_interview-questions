function largestUniqueNumber(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let best = -1;
  for (const [x, c] of count) if (c === 1) best = Math.max(best, x);
  return best;
}

module.exports = { largestUniqueNumber };
