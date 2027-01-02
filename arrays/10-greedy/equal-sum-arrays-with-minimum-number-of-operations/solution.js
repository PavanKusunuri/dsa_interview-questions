function minOperations(nums1, nums2) {
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  const [high, low] = sum(nums1) >= sum(nums2) ? [nums1, nums2] : [nums2, nums1];
  let gap = sum(high) - sum(low);
  const gains = new Array(6).fill(0);
  for (const x of high) gains[x - 1]++;
  for (const x of low) gains[6 - x]++;
  let moves = 0;
  for (let g = 5; g > 0 && gap > 0; g--) {
    const use = Math.min(gains[g], Math.ceil(gap / g));
    moves += use;
    gap -= use * g;
  }
  return gap <= 0 ? moves : -1;
}

module.exports = { minOperations };
