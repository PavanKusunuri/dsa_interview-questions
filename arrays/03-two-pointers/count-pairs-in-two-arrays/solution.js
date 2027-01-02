function countPairs(nums1, nums2) {
  const d = nums1.map((a, i) => a - nums2[i]).sort((x, y) => x - y);
  let left = 0;
  let right = d.length - 1;
  let total = 0;
  while (left < right) {
    if (d[left] + d[right] > 0) total += right-- - left;
    else left++;
  }
  return total;
}

module.exports = { countPairs };
