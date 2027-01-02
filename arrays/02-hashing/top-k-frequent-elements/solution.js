function topKFrequent(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [value, times] of count) buckets[times].push(value);
  return buckets.reverse().flat().slice(0, k);
}

module.exports = { topKFrequent };
