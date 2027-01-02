function findMedianSortedArrays(nums1, nums2) {
  const [a, b] = nums1.length <= nums2.length ? [nums1, nums2] : [nums2, nums1];
  const m = a.length;
  const n = b.length;
  const half = (m + n + 1) >> 1;
  let low = 0;
  let high = m;
  for (;;) {
    const i = (low + high) >> 1;
    const j = half - i;
    const aLeft = i ? a[i - 1] : -Infinity;
    const aRight = i < m ? a[i] : Infinity;
    const bLeft = j ? b[j - 1] : -Infinity;
    const bRight = j < n ? b[j] : Infinity;
    if (aLeft > bRight) high = i - 1;
    else if (bLeft > aRight) low = i + 1;
    else if ((m + n) % 2) return Math.max(aLeft, bLeft);
    else return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
  }
}

module.exports = { findMedianSortedArrays };
