function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const lastS = new Map();
  const lastT = new Map();
  for (let i = 0; i < s.length; i++) {
    if (lastS.get(s[i]) !== lastT.get(t[i])) return false;
    lastS.set(s[i], i);
    lastT.set(t[i], i);
  }
  return true;
}

module.exports = { isIsomorphic };
