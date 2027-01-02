function maximumSetSize(nums1, nums2) {
  const a = new Set(nums1);
  const b = new Set(nums2);
  const shared = [...a].filter((x) => b.has(x)).length;
  const half = nums1.length / 2;
  const first = Math.min(a.size - shared, half);
  const second = Math.min(b.size - shared, half);
  return first + second + Math.min(shared, 2 * half - first - second);
}

module.exports = { maximumSetSize };
