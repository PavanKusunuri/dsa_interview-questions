function countGoodSubsequences(s) {
  const mod = 1000000007n;
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const counts = [...count.values()];
  const most = Math.max(...counts);
  const power = (b, e) => {
    let r = 1n;
    for (; e > 0n; e >>= 1n) {
      if (e & 1n) r = (r * b) % mod;
      b = (b * b) % mod;
    }
    return r;
  };
  const fact = [1n];
  for (let i = 1; i <= most; i++) fact.push((fact[i - 1] * BigInt(i)) % mod);
  const inverse = fact.map((f) => power(f, mod - 2n));
  let total = 0n;
  for (let f = 1; f <= most; f++) {
    let ways = 1n;
    for (const c of counts) {
      if (c >= f) ways = (ways * (1n + ((fact[c] * inverse[f]) % mod) * inverse[c - f])) % mod;
    }
    total = (total + ways - 1n) % mod;
  }
  return Number(total);
}

module.exports = { countGoodSubsequences };
