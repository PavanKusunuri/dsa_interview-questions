function makeStringSorted(s) {
  const mod = 1000000007n;
  const n = s.length;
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
  const count = new Array(26).fill(0);
  for (const c of s) count[c.charCodeAt(0) - 97]++;
  let rank = 0n;
  for (let i = 0; i < n; i++) {
    const code = s.charCodeAt(i) - 97;
    const smaller = count.slice(0, code).reduce((a, b) => a + b, 0);
    if (smaller) {
      let ways = (fact[n - i - 1] * BigInt(smaller)) % mod;
      for (const v of count) if (v > 1) ways = (ways * inverse[v]) % mod;
      rank = (rank + ways) % mod;
    }
    count[code]--;
  }
  return Number(rank);
}

module.exports = { makeStringSorted };
