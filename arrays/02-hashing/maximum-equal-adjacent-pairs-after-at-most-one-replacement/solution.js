function maxEqualAdjacentPairs(nums) {
  let same = 0;
  let top = 0;
  const mixed = new Map();
  for (let i = 1; i < nums.length; i++) {
    const a = nums[i - 1];
    const b = nums[i];
    if (a === b) {
      same++;
      continue;
    }
    const key = `${Math.min(a, b)},${Math.max(a, b)}`;
    mixed.set(key, (mixed.get(key) ?? 0) + 1);
    top = Math.max(top, mixed.get(key));
  }
  return same + top;
}

module.exports = { maxEqualAdjacentPairs };
