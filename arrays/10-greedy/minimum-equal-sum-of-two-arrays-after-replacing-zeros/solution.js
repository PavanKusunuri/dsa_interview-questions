function minSum(nums1, nums2) {
  const measure = (nums) => {
    const zeros = nums.filter((x) => x === 0).length;
    return [nums.reduce((a, b) => a + b, 0) + zeros, zeros];
  };
  const [a, zeros1] = measure(nums1);
  const [b, zeros2] = measure(nums2);
  if ((a < b && !zeros1) || (b < a && !zeros2)) return -1;
  return Math.max(a, b);
}

module.exports = { minSum };
