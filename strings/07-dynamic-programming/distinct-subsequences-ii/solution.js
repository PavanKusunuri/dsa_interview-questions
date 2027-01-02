function distinctSubseqII(s) {
  const ends = {};
  const total = () => Object.values(ends).reduce((a, b) => (a + b) % 1000000007, 0);
  for (const c of s) ends[c] = (total() + 1) % 1000000007;
  return total();
}

module.exports = { distinctSubseqII };
