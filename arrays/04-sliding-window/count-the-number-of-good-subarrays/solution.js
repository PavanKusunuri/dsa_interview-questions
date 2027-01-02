function countGood(nums, k) {
  const count = new Map();
  let pairs = 0;
  let left = 0;
  let total = 0;
  for (const x of nums) {
    pairs += count.get(x) ?? 0;
    count.set(x, (count.get(x) ?? 0) + 1);
    while (pairs >= k) {
      const old = nums[left++];
      count.set(old, count.get(old) - 1);
      pairs -= count.get(old);
    }
    total += left;
  }
  return total;
}

module.exports = { countGood };
