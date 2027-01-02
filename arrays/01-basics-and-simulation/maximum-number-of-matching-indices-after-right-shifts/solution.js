function maximumMatchingIndices(nums1, nums2) {
  const n = nums1.length;
  let best = 0;
  for (let s = 0; s < n; s++) best = Math.max(best, nums2.filter((x, i) => nums1[(i - s + n) % n] === x).length);
  return best;
}

module.exports = { maximumMatchingIndices };
