function numberOfWaysToTransform(s, t, k) {
  const mod = 1000000007n;
  const n = s.length;
  const fail = new Array(n).fill(0);
  for (let i = 1, j = 0; i < n; i++) {
    while (j && t[i] !== t[j]) j = fail[j - 1];
    if (t[i] === t[j]) j++;
    fail[i] = j;
  }
  const text = s + s.slice(0, -1);
  let zero = 0n;
  let other = 0n;
  for (let i = 0, j = 0; i < text.length; i++) {
    while (j && text[i] !== t[j]) j = fail[j - 1];
    if (text[i] === t[j]) j++;
    if (j === n) {
      if (i === n - 1) zero++;
      else other++;
      j = fail[j - 1];
    }
  }
  const power = (base, e) => {
    let result = 1n;
    for (; e > 0n; e >>= 1n) {
      if (e & 1n) result = (result * base) % mod;
      base = (base * base) % mod;
    }
    return result;
  };
  const p = power(BigInt(n - 1), BigInt(k));
  const sign = BigInt(k) % 2n === 0n ? 1n : -1n;
  const inverse = power(BigInt(n), mod - 2n);
  const home = ((p + sign * BigInt(n - 1) + mod) * inverse) % mod;
  const away = ((p - sign + mod) * inverse) % mod;
  return Number((zero * home + other * away) % mod);
}

module.exports = { numberOfWaysToTransform };
