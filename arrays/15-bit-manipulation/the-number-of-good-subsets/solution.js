const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function numberOfGoodSubsets(nums) {
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  const count = new Array(31).fill(0);
  for (const x of nums) count[x]++;
  const ways = new Array(1024).fill(0);
  ways[0] = 1;
  for (let x = 2; x <= 30; x++) {
    if (!count[x] || primes.some((p) => x % (p * p) === 0)) continue;
    const mask = primes.reduce((m, p, i) => (x % p === 0 ? m | (1 << i) : m), 0);
    for (let used = 1023; used >= 0; used--) {
      if (!(used & mask)) ways[used | mask] = (ways[used | mask] + mulmod(ways[used], count[x])) % 1000000007;
    }
  }
  let total = (ways.reduce((a, b) => (a + b) % 1000000007, 0) - 1 + 1000000007) % 1000000007;
  for (let i = 0; i < count[1]; i++) total = (total * 2) % 1000000007;
  return total;
}

module.exports = { numberOfGoodSubsets };
