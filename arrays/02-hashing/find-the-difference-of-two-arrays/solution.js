function findDifference(nums1, nums2) {
  const a = new Set(nums1);
  const b = new Set(nums2);
  return [[...a].filter((x) => !b.has(x)), [...b].filter((x) => !a.has(x))];
}

module.exports = { findDifference };
