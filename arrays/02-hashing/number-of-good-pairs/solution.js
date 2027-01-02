function numIdenticalPairs(nums) {
  const count = new Map();
  let total = 0;
  for (const x of nums) {
    total += count.get(x) ?? 0;
    count.set(x, (count.get(x) ?? 0) + 1);
  }
  return total;
}

module.exports = { numIdenticalPairs };
