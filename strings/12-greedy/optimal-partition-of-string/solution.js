function partitionString(s) {
  let pieces = 1;
  const seen = new Set();
  for (const c of s) {
    if (seen.has(c)) {
      pieces++;
      seen.clear();
    }
    seen.add(c);
  }
  return pieces;
}

module.exports = { partitionString };
