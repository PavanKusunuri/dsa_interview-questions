function advantageCount(nums1, nums2) {
  const mine = [...nums1].sort((a, b) => a - b);
  let low = 0;
  let high = mine.length - 1;
  const result = new Array(mine.length);
  const order = nums2.map((_, i) => i).sort((a, b) => nums2[b] - nums2[a]);
  for (const i of order) result[i] = mine[high] > nums2[i] ? mine[high--] : mine[low++];
  return result;
}

module.exports = { advantageCount };
