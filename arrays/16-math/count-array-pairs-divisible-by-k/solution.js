const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function countPairs(nums, k) {
  const seen = new Map();
  let total = 0;
  for (const x of nums) {
    const g = gcd(x, k);
    for (const [other, c] of seen) if ((g * other) % k === 0) total += c;
    seen.set(g, (seen.get(g) ?? 0) + 1);
  }
  return total;
}

module.exports = { countPairs };
