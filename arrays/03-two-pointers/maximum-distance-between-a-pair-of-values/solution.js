function maxDistance(nums1, nums2) {
  let i = 0;
  let best = 0;
  nums2.forEach((x, j) => {
    while (i < nums1.length && nums1[i] > x) i++;
    if (i < nums1.length) best = Math.max(best, j - i);
  });
  return best;
}

module.exports = { maxDistance };
