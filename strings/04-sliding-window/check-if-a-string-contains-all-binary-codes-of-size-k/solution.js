function hasAllCodes(s, k) {
  const seen = new Set();
  for (let i = 0; i + k <= s.length; i++) seen.add(s.slice(i, i + k));
  return seen.size === 2 ** k;
}

module.exports = { hasAllCodes };
