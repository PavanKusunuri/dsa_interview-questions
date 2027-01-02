const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function magicalSum(m, k, nums) {
  const choose = [[1]];
  for (let i = 1; i <= m; i++) {
    choose.push(Array.from({ length: i + 1 }, (_, j) => ((choose[i - 1][j - 1] ?? 0) + (choose[i - 1][j] ?? 0)) % MOD));
  }
  const powers = nums.map((x) => {
    const row = [1];
    for (let t = 1; t <= m; t++) row.push(mulmod(row[t - 1], x));
    return row;
  });
  const memo = new Map();
  const ways = (i, left, carry, need) => {
    if (left === 0) return [...carry.toString(2)].filter((b) => b === '1').length === need ? 1 : 0;
    if (i === nums.length) return 0;
    const key = ((i * 31 + left) * 31 + carry) * 31 + need;
    if (memo.has(key)) return memo.get(key);
    let total = 0;
    for (let t = 0; t <= left; t++) {
      const value = carry + t;
      const rest = need - (value & 1);
      if (rest < 0) continue;
      const below = ways(i + 1, left - t, value >> 1, rest);
      if (below) total = (total + mulmod(mulmod(choose[left][t], powers[i][t]), below)) % MOD;
    }
    memo.set(key, total);
    return total;
  };
  return ways(0, m, 0, k);
}

module.exports = { magicalSum };
