function areKAnagrams(a, b, k) {
  if (a.length !== b.length) return false;
  const count = {};
  for (const c of b) count[c] = (count[c] ?? 0) + 1;
  let unmatched = 0;
  for (const c of a) {
    if (count[c]) count[c]--;
    else unmatched++;
  }
  return unmatched <= k;
}

module.exports = { areKAnagrams };
