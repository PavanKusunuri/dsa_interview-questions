function firstUniqueFreq(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const shared = new Map();
  for (const c of count.values()) shared.set(c, (shared.get(c) ?? 0) + 1);
  return nums.find((x) => shared.get(count.get(x)) === 1) ?? -1;
}

module.exports = { firstUniqueFreq };
