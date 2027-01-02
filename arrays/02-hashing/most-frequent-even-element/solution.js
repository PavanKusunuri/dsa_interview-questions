function mostFrequentEven(nums) {
  const count = new Map();
  for (const x of nums) if (x % 2 === 0) count.set(x, (count.get(x) ?? 0) + 1);
  let best = -1;
  for (const [x, c] of count) {
    if (best < 0 || c > count.get(best) || (c === count.get(best) && x < best)) best = x;
  }
  return best;
}

module.exports = { mostFrequentEven };
