function intersection(nums1, nums2) {
  const first = new Set(nums1);
  return [...new Set(nums2.filter((x) => first.has(x)))];
}

module.exports = { intersection };
