function findIntersectionValues(nums1, nums2) {
  const a = new Set(nums1);
  const b = new Set(nums2);
  return [nums1.filter((x) => b.has(x)).length, nums2.filter((x) => a.has(x)).length];
}

module.exports = { findIntersectionValues };
