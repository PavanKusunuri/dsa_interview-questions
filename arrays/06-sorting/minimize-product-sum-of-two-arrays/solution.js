function minProductSum(nums1, nums2) {
  const a = [...nums1].sort((x, y) => x - y);
  const b = [...nums2].sort((x, y) => y - x);
  return a.reduce((total, x, i) => total + x * b[i], 0);
}

module.exports = { minProductSum };
