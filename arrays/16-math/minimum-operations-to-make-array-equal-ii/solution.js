function minOperations(nums1, nums2, k) {
  let up = 0;
  let down = 0;
  for (let i = 0; i < nums1.length; i++) {
    const d = nums1[i] - nums2[i];
    if (!k) {
      if (d) return -1;
      continue;
    }
    if (d % k) return -1;
    if (d > 0) down += d / k;
    else up -= d / k;
  }
  return up === down ? up : -1;
}

module.exports = { minOperations };
