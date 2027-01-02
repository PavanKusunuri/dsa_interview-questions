function intersect(nums1, nums2) {
  const count = new Map();
  for (const x of nums1) count.set(x, (count.get(x) ?? 0) + 1);
  const result = [];
  for (const x of nums2) {
    if (count.get(x) > 0) {
      result.push(x);
      count.set(x, count.get(x) - 1);
    }
  }
  return result;
}

module.exports = { intersect };
