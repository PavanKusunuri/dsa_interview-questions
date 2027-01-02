function maxSum(nums1, nums2) {
  let a = 0;
  let b = 0;
  for (let i = 0, j = 0; i < nums1.length || j < nums2.length; ) {
    const x = i < nums1.length ? nums1[i] : Infinity;
    const y = j < nums2.length ? nums2[j] : Infinity;
    if (x < y) {
      a += x;
      i++;
    } else if (y < x) {
      b += y;
      j++;
    } else {
      a = b = Math.max(a, b) + x;
      i++;
      j++;
    }
  }
  return Math.max(a, b) % 1000000007;
}

module.exports = { maxSum };
