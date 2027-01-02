function mostFrequent(nums, key) {
  const count = new Map();
  let best = 0;
  for (let i = 0; i + 1 < nums.length; i++) {
    if (nums[i] !== key) continue;
    const next = nums[i + 1];
    count.set(next, (count.get(next) ?? 0) + 1);
    if (!best || count.get(next) > count.get(best)) best = next;
  }
  return best;
}

module.exports = { mostFrequent };
