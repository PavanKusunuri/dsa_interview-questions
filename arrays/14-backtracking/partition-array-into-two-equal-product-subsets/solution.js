function checkEqualPartitions(nums, target) {
  const goal = BigInt(target);
  if (nums.reduce((p, x) => p * BigInt(x), 1n) !== goal * goal) return false;
  const products = new Set([1n]);
  for (const x of nums) {
    for (const p of [...products]) if (goal % (p * BigInt(x)) === 0n) products.add(p * BigInt(x));
  }
  return products.has(goal);
}

module.exports = { checkEqualPartitions };
