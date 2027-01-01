function numberOfSubstrings(s) {
  const last = { a: -1, b: -1, c: -1 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    last[s[i]] = i;
    total += Math.min(last.a, last.b, last.c) + 1;
  }
  return total;
}

module.exports = { numberOfSubstrings };
