function residuePrefixes(s) {
  const seen = new Set();
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    seen.add(s[i]);
    if (seen.size === (i + 1) % 3) total++;
  }
  return total;
}

module.exports = { residuePrefixes };
