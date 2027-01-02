function getLargestOutlier(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let best = -Infinity;
  for (const s of count.keys()) {
    const outlier = total - 2 * s;
    if ((count.get(outlier) ?? 0) > (outlier === s ? 1 : 0)) best = Math.max(best, outlier);
  }
  return best;
}

module.exports = { getLargestOutlier };
