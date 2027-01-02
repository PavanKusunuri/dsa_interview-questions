function countNicePairs(nums) {
  const seen = new Map();
  let total = 0;
  for (const x of nums) {
    const key = x - Number([...String(x)].reverse().join(''));
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total % 1000000007;
}

module.exports = { countNicePairs };
