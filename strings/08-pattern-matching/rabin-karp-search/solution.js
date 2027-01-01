function rabinKarp(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0 || m > n) return [];
  const base = 256;
  const mod = 1000003; // small enough that products stay exact in JS numbers
  let high = 1;
  for (let i = 1; i < m; i++) high = (high * base) % mod;
  let target = 0;
  let window = 0;
  for (let i = 0; i < m; i++) {
    target = (target * base + pattern.charCodeAt(i)) % mod;
    window = (window * base + text.charCodeAt(i)) % mod;
  }
  const result = [];
  for (let i = 0; i + m <= n; i++) {
    if (window === target && text.startsWith(pattern, i)) result.push(i);
    if (i + m < n) {
      window = (window - ((text.charCodeAt(i) * high) % mod) + mod) % mod;
      window = (window * base + text.charCodeAt(i + m)) % mod;
    }
  }
  return result;
}

module.exports = { rabinKarp };
