function minimumXORSum(nums1, nums2) {
  const n = nums1.length;
  const best = new Array(1 << n).fill(Infinity);
  best[0] = 0;
  for (let mask = 0; mask < (1 << n) - 1; mask++) {
    let i = 0;
    for (let j = 0; j < n; j++) i += (mask >> j) & 1;
    for (let j = 0; j < n; j++) {
      if ((mask >> j) & 1) continue;
      const next = mask | (1 << j);
      best[next] = Math.min(best[next], best[mask] + (nums1[i] ^ nums2[j]));
    }
  }
  return best[(1 << n) - 1];
}

module.exports = { minimumXORSum };
