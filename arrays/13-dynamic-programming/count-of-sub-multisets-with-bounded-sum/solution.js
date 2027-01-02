const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function countSubMultisets(nums, l, r) {
  const M = 1000000007;
  const count = new Map();
  let sum = 0;
  for (const x of nums) {
    count.set(x, (count.get(x) ?? 0) + 1);
    sum += x;
  }
  const zeros = count.get(0) ?? 0;
  count.delete(0);
  const top = Math.min(sum, r);
  const ways = new Array(top + 1).fill(0);
  ways[0] = 1;
  for (const [value, c] of count) {
    for (let s = value; s <= top; s++) ways[s] = (ways[s] + ways[s - value]) % M;
    const over = (c + 1) * value;
    for (let s = top; s >= over; s--) ways[s] = (ways[s] - ways[s - over] + M) % M;
  }
  let total = 0;
  for (let s = l; s <= top; s++) total = (total + ways[s]) % M;
  return mulmod(total, zeros + 1);
}

module.exports = { countSubMultisets };
