function isPossibleToSplit(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  return Math.max(...count.values()) <= 2;
}

module.exports = { isPossibleToSplit };
