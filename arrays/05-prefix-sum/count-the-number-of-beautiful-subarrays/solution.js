function beautifulSubarrays(nums) {
  const seen = new Map([[0, 1]]);
  let mask = 0;
  let total = 0;
  for (const v of nums) {
    mask ^= v;
    total += seen.get(mask) ?? 0;
    seen.set(mask, (seen.get(mask) ?? 0) + 1);
  }
  return total;
}

module.exports = { beautifulSubarrays };
