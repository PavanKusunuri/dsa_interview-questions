function xorAllNums(nums1, nums2) {
  const all = (nums) => nums.reduce((a, b) => a ^ b, 0);
  return (nums2.length % 2 ? all(nums1) : 0) ^ (nums1.length % 2 ? all(nums2) : 0);
}

module.exports = { xorAllNums };
