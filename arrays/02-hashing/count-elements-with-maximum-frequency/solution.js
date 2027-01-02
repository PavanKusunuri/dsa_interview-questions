function maxFrequencyElements(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const top = Math.max(...count.values());
  return [...count.values()].filter((c) => c === top).length * top;
}

module.exports = { maxFrequencyElements };
