const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function subsequencePairCount(nums) {
  const MOD = 1000000007;
  const side = nums.reduce((a, b) => Math.max(a, b)) + 1;
  let ways = new Int32Array(side * side);
  ways[0] = 1;
  for (const x of nums) {
    const joined = Array.from({ length: side }, (_, a) => gcd(a, x));
    const grown = ways.slice();
    for (let a = 0; a < side; a++) {
      for (let b = 0; b < side; b++) {
        const w = ways[a * side + b];
        if (!w) continue;
        const first = joined[a] * side + b;
        const second = a * side + joined[b];
        grown[first] = (grown[first] + w) % MOD;
        grown[second] = (grown[second] + w) % MOD;
      }
    }
    ways = grown;
  }
  let total = 0;
  for (let g = 1; g < side; g++) total = (total + ways[g * side + g]) % MOD;
  return total;
}

module.exports = { subsequencePairCount };
