function maxSubarraySumCircular(nums) {
  let [high, low, total] = [0, 0, 0];
  let best = -Infinity;
  let worst = Infinity;
  for (const x of nums) {
    total += x;
    high = Math.max(high + x, x);
    best = Math.max(best, high);
    low = Math.min(low + x, x);
    worst = Math.min(worst, low);
  }
  return best > 0 ? Math.max(best, total - worst) : best;
}

module.exports = { maxSubarraySumCircular };
