function numberOfSpecialSubstrings(s) {
  const last = new Map();
  let start = 0;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    start = Math.max(start, (last.get(s[i]) ?? -1) + 1);
    last.set(s[i], i);
    total += i - start + 1;
  }
  return total;
}

module.exports = { numberOfSpecialSubstrings };
