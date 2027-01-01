function canConvertString(s, t, k) {
  if (s.length !== t.length) return false;
  const used = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    const d = (t.charCodeAt(i) - s.charCodeAt(i) + 26) % 26;
    if (!d) continue;
    if (d + 26 * used[d] > k) return false;
    used[d]++;
  }
  return true;
}

module.exports = { canConvertString };
