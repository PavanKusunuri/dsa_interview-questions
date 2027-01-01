function countAnagrams(s) {
  const mod = 1000000007n;
  let top = 1n;
  let bottom = 1n;
  for (const word of s.split(' ')) {
    const seen = {};
    for (let i = 0; i < word.length; i++) {
      seen[word[i]] = (seen[word[i]] ?? 0) + 1;
      top = (top * BigInt(i + 1)) % mod;
      bottom = (bottom * BigInt(seen[word[i]])) % mod;
    }
  }
  let inverse = 1n;
  for (let e = mod - 2n, b = bottom; e > 0n; e >>= 1n) {
    if (e & 1n) inverse = (inverse * b) % mod;
    b = (b * b) % mod;
  }
  return Number((top * inverse) % mod);
}

module.exports = { countAnagrams };
