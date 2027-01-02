function maxNonDecreasingLength(nums1, nums2) {
  let best = 1;
  let a = 1;
  let b = 1;
  for (let i = 1; i < nums1.length; i++) {
    const p = nums1[i - 1];
    const q = nums2[i - 1];
    const extend = (x) => 1 + Math.max(p <= x ? a : 0, q <= x ? b : 0);
    [a, b] = [extend(nums1[i]), extend(nums2[i])];
    best = Math.max(best, a, b);
  }
  return best;
}

module.exports = { maxNonDecreasingLength };
