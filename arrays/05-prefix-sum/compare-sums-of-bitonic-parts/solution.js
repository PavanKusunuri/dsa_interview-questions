function compareBitonicSums(nums) {
  let peak = 0;
  nums.forEach((x, i) => {
    if (x > nums[peak]) peak = i;
  });
  let difference = 0n;
  nums.forEach((x, i) => {
    if (i <= peak) difference += BigInt(x);
    if (i >= peak) difference -= BigInt(x);
  });
  if (difference === 0n) return -1;
  return difference > 0n ? 0 : 1;
}

module.exports = { compareBitonicSums };
