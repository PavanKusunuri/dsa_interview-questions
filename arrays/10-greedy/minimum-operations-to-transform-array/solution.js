function minOperations(nums1, nums2) {
  const extra = nums2[nums2.length - 1];
  let total = 0;
  let nearest = Infinity;
  nums1.forEach((a, i) => {
    const low = Math.min(a, nums2[i]);
    const high = Math.max(a, nums2[i]);
    total += high - low;
    nearest = Math.min(nearest, Math.max(low - extra, extra - high, 0));
  });
  return total + nearest + 1;
}

module.exports = { minOperations };
