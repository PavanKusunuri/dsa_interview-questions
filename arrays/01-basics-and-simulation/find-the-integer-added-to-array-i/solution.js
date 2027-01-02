function addedInteger(nums1, nums2) {
  return Math.min(...nums2) - Math.min(...nums1);
}

module.exports = { addedInteger };
