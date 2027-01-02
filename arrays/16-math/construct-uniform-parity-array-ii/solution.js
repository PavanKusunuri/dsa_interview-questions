function uniformArray(nums1) {
  return nums1.reduce((a, b) => Math.min(a, b)) % 2 === 1 || nums1.every((x) => x % 2 === 0);
}

module.exports = { uniformArray };
