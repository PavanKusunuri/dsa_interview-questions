function widestPairOfIndices(nums1, nums2) {
  const first = new Map([[0, -1]]);
  let total = 0;
  let best = 0;
  nums1.forEach((a, i) => {
    total += a - nums2[i];
    if (first.has(total)) best = Math.max(best, i - first.get(total));
    else first.set(total, i);
  });
  return best;
}

module.exports = { widestPairOfIndices };
