function maximumBeauty(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let left = 0;
  let best = 0;
  s.forEach((x, right) => {
    while (x - s[left] > 2 * k) left++;
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { maximumBeauty };
