function maxFrequency(nums, k, numOperations) {
  const s = [...nums].sort((a, b) => a - b);
  const n = s.length;
  let best = 0;
  let low = 0;
  let high = 0;
  for (let i = 0, j = 0; i < n; i = j) {
    while (j < n && s[j] === s[i]) j++;
    while (s[low] < s[i] - k) low++;
    while (high < n && s[high] <= s[i] + k) high++;
    best = Math.max(best, Math.min(high - low, j - i + numOperations));
  }
  for (let left = 0, right = 0; right < n; right++) {
    while (s[right] - s[left] > 2 * k) left++;
    best = Math.max(best, Math.min(right - left + 1, numOperations));
  }
  return best;
}

module.exports = { maxFrequency };
