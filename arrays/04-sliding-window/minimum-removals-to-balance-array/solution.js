function minRemoval(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let best = 0;
  for (let left = 0, right = 0; right < s.length; right++) {
    while (s[right] > s[left] * k) left++;
    best = Math.max(best, right - left + 1);
  }
  return s.length - best;
}

module.exports = { minRemoval };
