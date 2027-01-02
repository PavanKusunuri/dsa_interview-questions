function shortestSequence(rolls, k) {
  const seen = new Set();
  let length = 1;
  for (const r of rolls) {
    seen.add(r);
    if (seen.size === k) {
      length++;
      seen.clear();
    }
  }
  return length;
}

module.exports = { shortestSequence };
