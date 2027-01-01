function countBalancedPermutations(num) {
  const mod = 1000000007n;
  const digits = [...num].map(Number);
  const total = digits.reduce((a, b) => a + b, 0);
  const n = digits.length;
  if (total % 2) return 0;
  const even = Math.ceil(n / 2);
  const target = total / 2;
  const power = (b, e) => {
    let r = 1n;
    for (; e > 0n; e >>= 1n) {
      if (e & 1n) r = (r * b) % mod;
      b = (b * b) % mod;
    }
    return r;
  };
  const fact = [1n];
  for (let i = 1; i <= n; i++) fact.push((fact[i - 1] * BigInt(i)) % mod);
  const inverse = fact.map((f) => power(f, mod - 2n));
  const count = new Array(10).fill(0);
  for (const d of digits) count[d]++;
  let dp = new Map([[0, 1n]]);
  const width = target + 1;
  for (let digit = 0; digit < 10; digit++) {
    const copies = count[digit];
    if (!copies) continue;
    const next = new Map();
    for (const [state, ways] of dp) {
      const used = Math.floor(state / width);
      const value = state % width;
      for (let a = 0; a <= Math.min(copies, even - used) && value + a * digit <= target; a++) {
        const key = (used + a) * width + value + a * digit;
        next.set(key, ((next.get(key) ?? 0n) + ways * inverse[a] * inverse[copies - a]) % mod);
      }
    }
    dp = next;
  }
  const ways = dp.get(even * width + target) ?? 0n;
  return Number((ways * fact[even] * fact[n - even]) % mod);
}

module.exports = { countBalancedPermutations };
