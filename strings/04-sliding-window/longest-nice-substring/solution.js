function longestNiceSubstring(s) {
  const chars = new Set(s);
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (!chars.has(c.toLowerCase()) || !chars.has(c.toUpperCase())) {
      const left = longestNiceSubstring(s.slice(0, i));
      const right = longestNiceSubstring(s.slice(i + 1));
      return right.length > left.length ? right : left;
    }
  }
  return s;
}

module.exports = { longestNiceSubstring };
