function maxValue(nums1, nums0) {
  const MOD = 1000000007;
  const order = nums1.map((ones, i) => [ones, nums0[i]]);
  order.sort((a, b) => (a[1] > 0) - (b[1] > 0) || b[0] - a[0] || a[1] - b[1]);
  let result = 0;
  for (const [ones, zeros] of order) {
    for (let i = 0; i < ones; i++) result = (result * 2 + 1) % MOD;
    for (let i = 0; i < zeros; i++) result = (result * 2) % MOD;
  }
  return result;
}

module.exports = { maxValue };
