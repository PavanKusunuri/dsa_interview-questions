function maxFrequency(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let left = 0;
  let total = 0;
  let best = 0;
  s.forEach((x, right) => {
    total += x;
    while (x * (right - left + 1) - total > k) total -= s[left++];
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { maxFrequency };
