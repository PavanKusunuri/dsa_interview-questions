function minOperations(nums1, nums2) {
  const n = nums1.length;
  const cost = (a, b, used) => {
    for (let i = 0; i < n - 1; i++) {
      if (nums1[i] <= a && nums2[i] <= b) continue;
      if (nums2[i] > a || nums1[i] > b) return Infinity;
      used++;
    }
    return used;
  };
  const best = Math.min(cost(nums1[n - 1], nums2[n - 1], 0), cost(nums2[n - 1], nums1[n - 1], 1));
  return best === Infinity ? -1 : best;
}

module.exports = { minOperations };
