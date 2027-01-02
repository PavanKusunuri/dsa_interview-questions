function countMajoritySubarrays(nums, target) {
  const seen = new Map([[0, 1]]);
  let balance = 0;
  let smaller = 0;
  let total = 0;
  for (const x of nums) {
    if (x === target) smaller += seen.get(balance++) ?? 0;
    else smaller -= seen.get(--balance) ?? 0;
    seen.set(balance, (seen.get(balance) ?? 0) + 1);
    total += smaller;
  }
  return total;
}

module.exports = { countMajoritySubarrays };
