function waysToSplit(nums) {
  const p = [];
  nums.reduce((sum, x) => (p.push(sum + x), sum + x), 0);
  const n = p.length;
  const total = p[n - 1];
  let low = 0;
  let high = 0;
  let count = 0;
  for (let i = 0; i < n - 2; i++) {
    low = Math.max(low, i + 1);
    while (low < n - 1 && p[low] < 2 * p[i]) low++;
    high = Math.max(high, low);
    while (high < n - 1 && p[high] - p[i] <= total - p[high]) high++;
    count += high - low;
  }
  return count % 1000000007;
}

module.exports = { waysToSplit };
