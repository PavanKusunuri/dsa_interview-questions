function alternatingXOR(nums, target1, target2) {
  const MOD = 1000000007;
  const odd = new Map();
  const even = new Map([[0, 1]]);
  let x = 0;
  let a = 0;
  let b = 0;
  for (const v of nums) {
    x ^= v;
    a = even.get(x ^ target1) ?? 0;
    b = odd.get(x ^ target2) ?? 0;
    odd.set(x, ((odd.get(x) ?? 0) + a) % MOD);
    even.set(x, ((even.get(x) ?? 0) + b) % MOD);
  }
  return (a + b) % MOD;
}

module.exports = { alternatingXOR };
