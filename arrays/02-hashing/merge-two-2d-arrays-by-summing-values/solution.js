function mergeArrays(nums1, nums2) {
  const total = new Map();
  for (const [key, value] of [...nums1, ...nums2]) total.set(key, (total.get(key) ?? 0) + value);
  return [...total].sort((a, b) => a[0] - b[0]);
}

module.exports = { mergeArrays };
