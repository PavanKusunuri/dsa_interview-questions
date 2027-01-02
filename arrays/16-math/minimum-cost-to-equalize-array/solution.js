function minCostToEqualizeArray(nums, cost1, cost2) {
  const n = BigInt(nums.length);
  const low = BigInt(nums.reduce((a, b) => Math.min(a, b)));
  const high = BigInt(nums.reduce((a, b) => Math.max(a, b)));
  const total = BigInt(nums.reduce((a, b) => a + b, 0));
  const MOD = 1000000007n;
  const one = BigInt(cost1);
  const two = BigInt(cost2);
  if (n <= 2n || 2n * one <= two) return Number(((high * n - total) * one) % MOD);
  let best = -1n;
  for (let target = high; target <= 2n * high; target++) {
    const need = target * n - total;
    const biggest = target - low;
    let cost;
    if (biggest > need - biggest) {
      const pairs = need - biggest;
      cost = pairs * two + (biggest - pairs) * one;
    } else cost = (need / 2n) * two + (need % 2n) * one;
    if (best < 0n || cost < best) best = cost;
  }
  return Number(best % MOD);
}

module.exports = { minCostToEqualizeArray };
