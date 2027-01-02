// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function maxFrequency(nums, k, numOperations) {
  const s = [...nums].sort((a, b) => a - b);
  const count = new Map();
  for (const x of s) count.set(x, (count.get(x) ?? 0) + 1);
  let best = 0;
  for (let left = 0, right = 0; right < s.length; right++) {
    while (s[right] - s[left] > 2 * k) left++;
    best = Math.max(best, Math.min(right - left + 1, numOperations));
  }
  for (const [t, same] of count) {
    const near = upperBound(s, t + k) - lowerBound(s, t - k);
    best = Math.max(best, Math.min(near, same + numOperations));
  }
  return best;
}

module.exports = { maxFrequency };
