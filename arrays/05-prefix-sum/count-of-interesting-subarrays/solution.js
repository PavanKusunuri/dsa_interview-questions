function countInterestingSubarrays(nums, modulo, k) {
  const seen = new Map([[0, 1]]);
  let prefix = 0;
  let total = 0;
  for (const x of nums) {
    if (x % modulo === k) prefix = (prefix + 1) % modulo;
    total += seen.get((prefix - k + modulo) % modulo) ?? 0;
    seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
  }
  return total;
}

module.exports = { countInterestingSubarrays };
