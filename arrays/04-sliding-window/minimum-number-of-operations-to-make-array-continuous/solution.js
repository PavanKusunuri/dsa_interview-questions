function minOperations(nums) {
  const s = [...new Set(nums)].sort((a, b) => a - b);
  const n = nums.length;
  let left = 0;
  let keep = 0;
  s.forEach((x, right) => {
    while (x - s[left] >= n) left++;
    keep = Math.max(keep, right - left + 1);
  });
  return n - keep;
}

module.exports = { minOperations };
