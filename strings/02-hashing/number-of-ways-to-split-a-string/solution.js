function numWays(s) {
  const mod = 1000000007;
  const ones = [];
  for (let i = 0; i < s.length; i++) if (s[i] === '1') ones.push(i);
  if (ones.length % 3) return 0;
  if (!ones.length) return (((s.length - 1) * (s.length - 2)) / 2) % mod;
  const third = ones.length / 3;
  return ((ones[third] - ones[third - 1]) * (ones[2 * third] - ones[2 * third - 1])) % mod;
}

module.exports = { numWays };
