function isOneEditDistance(s, t) {
  if (s.length > t.length) [s, t] = [t, s];
  if (t.length - s.length > 1) return false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== t[i]) {
      return s.length === t.length
        ? s.slice(i + 1) === t.slice(i + 1)
        : s.slice(i) === t.slice(i + 1);
    }
  }
  return t.length === s.length + 1;
}

module.exports = { isOneEditDistance };
