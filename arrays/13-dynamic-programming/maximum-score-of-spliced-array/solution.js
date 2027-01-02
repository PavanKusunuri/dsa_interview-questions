function maximumsSplicedArray(nums1, nums2) {
  const score = (a, b) => {
    let best = 0;
    let current = 0;
    let total = 0;
    a.forEach((x, i) => {
      total += x;
      current = Math.max(0, current + b[i] - x);
      best = Math.max(best, current);
    });
    return total + best;
  };
  return Math.max(score(nums1, nums2), score(nums2, nums1));
}

module.exports = { maximumsSplicedArray };
