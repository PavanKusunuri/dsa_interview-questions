function minimumAddedInteger(nums1, nums2) {
  const a = [...nums1].sort((x, y) => x - y);
  const b = [...nums2].sort((x, y) => x - y);
  for (const start of [2, 1, 0]) {
    const x = b[0] - a[start];
    let j = 0;
    for (const v of a) if (j < b.length && v + x === b[j]) j++;
    if (j === b.length) return x;
  }
}

module.exports = { minimumAddedInteger };
