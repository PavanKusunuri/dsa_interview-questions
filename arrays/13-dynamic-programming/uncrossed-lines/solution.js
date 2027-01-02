function maxUncrossedLines(nums1, nums2) {
  const row = new Array(nums2.length + 1).fill(0);
  for (const a of nums1) {
    let diagonal = 0;
    for (let j = 1; j <= nums2.length; j++) {
      const above = row[j];
      row[j] = a === nums2[j - 1] ? diagonal + 1 : Math.max(above, row[j - 1]);
      diagonal = above;
    }
  }
  return row[nums2.length];
}

module.exports = { maxUncrossedLines };
