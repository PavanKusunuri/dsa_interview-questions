function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2) return false;
  let reach = 1n;
  for (const x of nums) reach |= reach << BigInt(x);
  return Boolean((reach >> BigInt(total / 2)) & 1n);
}

module.exports = { canPartition };
