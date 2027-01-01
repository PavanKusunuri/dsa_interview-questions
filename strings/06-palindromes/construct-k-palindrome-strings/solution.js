function canConstructK(s, k) {
  const odd = new Set();
  for (const c of s) {
    if (!odd.delete(c)) odd.add(c);
  }
  return odd.size <= k && k <= s.length;
}

module.exports = { canConstructK };
