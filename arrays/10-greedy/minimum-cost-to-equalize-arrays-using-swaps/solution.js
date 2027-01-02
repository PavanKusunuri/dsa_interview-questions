function minCost(nums1, nums2) {
  const difference = new Map();
  nums1.forEach((x) => difference.set(x, (difference.get(x) ?? 0) + 1));
  nums2.forEach((x) => difference.set(x, (difference.get(x) ?? 0) - 1));
  let cost = 0;
  for (const d of difference.values()) {
    if (d % 2) return -1;
    if (d > 0) cost += d / 2;
  }
  return cost;
}

module.exports = { minCost };
