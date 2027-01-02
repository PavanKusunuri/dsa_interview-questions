function minLargest(nums1, nums2) {
  const following = (value, parity) => ((value + 1) % 2 === parity ? value + 1 : value + 2);
  const row = [0];
  for (const parity of nums2) row.push(following(row[row.length - 1], parity));
  for (const a of nums1) {
    row[0] = following(row[0], a);
    nums2.forEach((b, j) => {
      row[j + 1] = Math.min(following(row[j + 1], a), following(row[j], b));
    });
  }
  return row[row.length - 1];
}

module.exports = { minLargest };
