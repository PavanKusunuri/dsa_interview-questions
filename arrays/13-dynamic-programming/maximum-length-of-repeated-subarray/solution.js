function findLength(nums1, nums2) {
  const row = new Array(nums2.length + 1).fill(0);
  let best = 0;
  for (const a of nums1) {
    for (let j = nums2.length; j > 0; j--) {
      row[j] = nums2[j - 1] === a ? row[j - 1] + 1 : 0;
      best = Math.max(best, row[j]);
    }
  }
  return best;
}

module.exports = { findLength };
