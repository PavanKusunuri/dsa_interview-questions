function minimumCost(nums, k) {
  const total = nums.reduce((a, x) => a + BigInt(x), 0n);
  const refills = (total - 1n) / BigInt(k);
  return Number(((refills * (refills + 1n)) / 2n) % 1000000007n);
}

module.exports = { minimumCost };
