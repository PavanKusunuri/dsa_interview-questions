function countKDifference(nums, k) {
  const seen = new Map();
  let total = 0;
  for (const x of nums) {
    total += (seen.get(x - k) ?? 0) + (seen.get(x + k) ?? 0);
    seen.set(x, (seen.get(x) ?? 0) + 1);
  }
  return total;
}

module.exports = { countKDifference };
