const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function numberOfSubsequences(nums) {
  const n = nums.length;
  const seen = new Map();
  const key = (a, b) => {
    const g = gcd(a, b);
    return (a / g) * 1001 + b / g;
  };
  let total = 0;
  for (let r = 4; r < n - 2; r++) {
    const q = r - 2;
    for (let p = 0; p < q - 1; p++) {
      const k = key(nums[p], nums[q]);
      seen.set(k, (seen.get(k) ?? 0) + 1);
    }
    for (let s = r + 2; s < n; s++) total += seen.get(key(nums[s], nums[r])) ?? 0;
  }
  return total;
}

module.exports = { numberOfSubsequences };
