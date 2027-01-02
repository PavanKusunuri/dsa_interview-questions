function subarraysWithMoreOnesThanZeros(nums) {
  const seen = new Map([[0, 1]]);
  let prefix = 0;
  let smaller = 0;
  let total = 0;
  for (const x of nums) {
    if (x) {
      smaller += seen.get(prefix) ?? 0;
      prefix++;
    } else {
      prefix--;
      smaller -= seen.get(prefix) ?? 0;
    }
    total = (total + smaller) % 1000000007;
    seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
  }
  return total;
}

module.exports = { subarraysWithMoreOnesThanZeros };
