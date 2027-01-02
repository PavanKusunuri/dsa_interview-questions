function splitArraySameAverage(nums) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  const half = n >> 1;
  const sizes = [];
  for (let s = 1; s <= half; s++) if ((total * s) % n === 0) sizes.push(s);
  if (!sizes.length) return false;
  // reach[s] has bit t set if some s numbers sum to t
  const reach = new Array(half + 1).fill(0n);
  reach[0] = 1n;
  for (const x of nums) {
    for (let s = half; s > 0; s--) reach[s] |= reach[s - 1] << BigInt(x);
  }
  return sizes.some((s) => (reach[s] >> BigInt((total * s) / n)) & 1n);
}

module.exports = { splitArraySameAverage };
