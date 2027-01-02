function numberOfPairs(nums1, nums2, k) {
  const count = new Map();
  let top = 0;
  for (const a of nums1) {
    if (a % k) continue;
    count.set(a / k, (count.get(a / k) ?? 0) + 1);
    top = Math.max(top, a / k);
  }
  const divisors = new Map();
  for (const b of nums2) divisors.set(b, (divisors.get(b) ?? 0) + 1);
  let total = 0;
  for (const [b, times] of divisors) {
    for (let x = b; x <= top; x += b) total += times * (count.get(x) ?? 0);
  }
  return total;
}

module.exports = { numberOfPairs };
