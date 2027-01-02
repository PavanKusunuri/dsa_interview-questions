function numSubseq(nums, target) {
  const MOD = 1000000007;
  const s = [...nums].sort((a, b) => a - b);
  const powers = [1];
  for (let i = 1; i < s.length; i++) powers.push((powers[i - 1] * 2) % MOD);
  let total = 0;
  for (let i = 0, j = s.length - 1; i <= j; ) {
    if (s[i] + s[j] > target) j--;
    else {
      total = (total + powers[j - i]) % MOD;
      i++;
    }
  }
  return total;
}

module.exports = { numSubseq };
