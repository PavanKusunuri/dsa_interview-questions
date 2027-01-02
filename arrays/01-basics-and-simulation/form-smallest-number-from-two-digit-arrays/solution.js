function minNumber(nums1, nums2) {
  const shared = nums1.filter((x) => nums2.includes(x));
  if (shared.length) return Math.min(...shared);
  const [a, b] = [Math.min(...nums1), Math.min(...nums2)].sort((x, y) => x - y);
  return 10 * a + b;
}

module.exports = { minNumber };
