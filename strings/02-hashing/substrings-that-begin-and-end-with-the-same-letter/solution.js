function numberOfSubstrings(s) {
  const seen = new Map();
  let total = 0;
  for (const c of s) {
    seen.set(c, (seen.get(c) ?? 0) + 1);
    total += seen.get(c);
  }
  return total;
}

module.exports = { numberOfSubstrings };
