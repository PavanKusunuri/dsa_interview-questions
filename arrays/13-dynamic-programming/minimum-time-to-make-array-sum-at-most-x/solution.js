function minimumTime(nums1, nums2, x) {
  const n = nums1.length;
  const saved = new Array(n + 1).fill(0);
  for (const i of nums2.map((_, i) => i).sort((a, b) => nums2[a] - nums2[b])) {
    for (let j = n; j > 0; j--) saved[j] = Math.max(saved[j], saved[j - 1] + nums1[i] + j * nums2[i]);
  }
  const start = nums1.reduce((a, b) => a + b, 0);
  const growth = nums2.reduce((a, b) => a + b, 0);
  for (let t = 0; t <= n; t++) if (start + t * growth - saved[t] <= x) return t;
  return -1;
}

module.exports = { minimumTime };
