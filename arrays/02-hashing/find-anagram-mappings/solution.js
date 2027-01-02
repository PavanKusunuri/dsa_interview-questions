function anagramMappings(nums1, nums2) {
  const where = new Map(nums2.map((x, i) => [x, i]));
  return nums1.map((x) => where.get(x));
}

module.exports = { anagramMappings };
