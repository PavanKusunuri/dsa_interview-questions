function maxDotProduct(nums1, nums2) {
  const row = new Array(nums2.length + 1).fill(-Infinity);
  for (const a of nums1) {
    let diagonal = -Infinity;
    for (let j = 1; j <= nums2.length; j++) {
      const above = row[j];
      row[j] = Math.max(a * nums2[j - 1] + Math.max(0, diagonal), above, row[j - 1]);
      diagonal = above;
    }
  }
  return row[nums2.length];
}

module.exports = { maxDotProduct };
