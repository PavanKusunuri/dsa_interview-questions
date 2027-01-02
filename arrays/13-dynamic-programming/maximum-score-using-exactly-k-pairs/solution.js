function maxScore(nums1, nums2, k) {
  const n = nums1.length;
  const m = nums2.length;
  let best = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0n));
  const lowest = -(10n ** 30n);
  for (let used = 0; used < k; used++) {
    const grown = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(lowest));
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        let v = best[i - 1][j - 1] + BigInt(nums1[i - 1]) * BigInt(nums2[j - 1]);
        if (grown[i - 1][j] > v) v = grown[i - 1][j];
        if (grown[i][j - 1] > v) v = grown[i][j - 1];
        grown[i][j] = v;
      }
    }
    best = grown;
  }
  return Number(best[n][m]);
}

module.exports = { maxScore };
