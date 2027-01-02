function numTriplets(nums1, nums2) {
  const count = (squares, others) => {
    const values = new Map();
    for (const x of squares) values.set(x * x, (values.get(x * x) ?? 0) + 1);
    let total = 0;
    for (const [value, times] of values) {
      const seen = new Map();
      for (const y of others) {
        if (value % y === 0) total += times * (seen.get(value / y) ?? 0);
        seen.set(y, (seen.get(y) ?? 0) + 1);
      }
    }
    return total;
  };
  return count(nums1, nums2) + count(nums2, nums1);
}

module.exports = { numTriplets };
