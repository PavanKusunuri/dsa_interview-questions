function subsequenceSumOr(nums) {
  let result = 0n;
  let prefix = 0n;
  for (const x of nums) {
    prefix += BigInt(x);
    result |= BigInt(x) | prefix;
  }
  return Number(result);
}

module.exports = { subsequenceSumOr };
