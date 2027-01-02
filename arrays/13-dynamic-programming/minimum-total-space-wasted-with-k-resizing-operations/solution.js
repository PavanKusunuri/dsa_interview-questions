function minSpaceWastedKResizing(nums, k) {
  const n = nums.length;
  let best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let segment = 0; segment <= k; segment++) {
    const current = new Array(n + 1).fill(Infinity);
    current[0] = 0;
    for (let end = 1; end <= n; end++) {
      let top = 0;
      let total = 0;
      for (let start = end - 1; start >= 0; start--) {
        top = Math.max(top, nums[start]);
        total += nums[start];
        current[end] = Math.min(current[end], best[start] + top * (end - start) - total);
      }
    }
    best = current;
  }
  return best[n];
}

module.exports = { minSpaceWastedKResizing };
