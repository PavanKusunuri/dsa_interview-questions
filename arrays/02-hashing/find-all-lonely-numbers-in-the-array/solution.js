function findLonely(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  return [...count.keys()].filter((x) => count.get(x) === 1 && !count.has(x - 1) && !count.has(x + 1));
}

module.exports = { findLonely };
