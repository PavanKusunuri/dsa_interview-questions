function findPairs(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let pairs = 0;
  for (const [x, c] of count) if (k === 0 ? c > 1 : count.has(x + k)) pairs++;
  return pairs;
}

module.exports = { findPairs };
