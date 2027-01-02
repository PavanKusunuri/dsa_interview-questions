function minSumSquareDiff(nums1, nums2, k1, k2) {
  const differences = nums1.map((a, i) => Math.abs(a - nums2[i]));
  const top = differences.reduce((a, b) => Math.max(a, b), 0);
  const count = new Array(top + 1).fill(0);
  for (const d of differences) count[d]++;
  let budget = k1 + k2;
  for (let d = top; d > 0 && budget; d--) {
    const moved = Math.min(budget, count[d]);
    count[d] -= moved;
    count[d - 1] += moved;
    budget -= moved;
  }
  return count.reduce((total, c, d) => total + d * d * c, 0);
}

module.exports = { minSumSquareDiff };
