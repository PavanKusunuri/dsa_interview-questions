function twoOutOfThree(nums1, nums2, nums3) {
  const count = new Map();
  for (const list of [nums1, nums2, nums3]) {
    for (const v of new Set(list)) count.set(v, (count.get(v) ?? 0) + 1);
  }
  return [...count.keys()].filter((v) => count.get(v) >= 2);
}

module.exports = { twoOutOfThree };
