const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function countPermutations(complexity) {
  if (complexity.some((c, i) => i && c <= complexity[0])) return 0;
  let result = 1;
  for (let i = 2; i < complexity.length; i++) result = mulmod(result, i);
  return result;
}

module.exports = { countPermutations };
