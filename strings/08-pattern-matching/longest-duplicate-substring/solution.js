function longestDupSubstring(s) {
  const base = 131;
  const mod = 1000000007;
  // (a * b) % mod without losing precision
  const mulmod = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const find = (length) => {
    let high = 1;
    for (let i = 1; i < length; i++) high = mulmod(high, base);
    let window = 0;
    for (let i = 0; i < length; i++) window = (window * base + s.charCodeAt(i)) % mod;
    const seen = new Map();
    for (let start = 0; start + length <= s.length; start++) {
      if (!seen.has(window)) seen.set(window, []);
      const piece = s.slice(start, start + length);
      if (seen.get(window).some((other) => s.startsWith(piece, other))) return start;
      seen.get(window).push(start);
      if (start + length < s.length) {
        window = (window - mulmod(high, s.charCodeAt(start)) + mod) % mod;
        window = (window * base + s.charCodeAt(start + length)) % mod;
      }
    }
    return -1;
  };
  let low = 1;
  let high = s.length - 1;
  let best = '';
  while (low <= high) {
    const mid = (low + high) >> 1;
    const start = find(mid);
    if (start >= 0) {
      best = s.slice(start, start + mid);
      low = mid + 1;
    } else high = mid - 1;
  }
  return best;
}

module.exports = { longestDupSubstring };
