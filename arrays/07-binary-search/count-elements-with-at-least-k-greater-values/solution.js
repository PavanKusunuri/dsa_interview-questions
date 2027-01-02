function countElements(nums, k) {
  if (!k) return nums.length;
  const s = [...nums].sort((a, b) => a - b);
  return s.indexOf(s[s.length - k]);
}

module.exports = { countElements };
