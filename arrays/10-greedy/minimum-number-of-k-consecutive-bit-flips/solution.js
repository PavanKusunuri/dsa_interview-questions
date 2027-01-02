function minKBitFlips(nums, k) {
  const n = nums.length;
  const started = new Array(n).fill(0);
  let active = 0;
  let flips = 0;
  for (let i = 0; i < n; i++) {
    if (i >= k) active -= started[i - k];
    if ((nums[i] + active) % 2 === 0) {
      if (i + k > n) return -1;
      started[i] = 1;
      active++;
      flips++;
    }
  }
  return flips;
}

module.exports = { minKBitFlips };
