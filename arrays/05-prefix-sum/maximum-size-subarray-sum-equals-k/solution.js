function maxSubArrayLen(nums, k) {
  const first = new Map([[0, -1]]);
  let total = 0;
  let best = 0;
  nums.forEach((x, i) => {
    total += x;
    if (first.has(total - k)) best = Math.max(best, i - first.get(total - k));
    if (!first.has(total)) first.set(total, i);
  });
  return best;
}

module.exports = { maxSubArrayLen };
