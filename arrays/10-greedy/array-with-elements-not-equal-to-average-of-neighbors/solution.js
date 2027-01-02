function rearrangeArray(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const half = Math.ceil(s.length / 2);
  return s.map((_, i) => (i % 2 ? s[half + (i >> 1)] : s[i >> 1]));
}

module.exports = { rearrangeArray };
