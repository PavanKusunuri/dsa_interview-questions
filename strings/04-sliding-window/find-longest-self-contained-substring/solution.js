function maxSubstringLength(s) {
  const first = new Map();
  const last = new Map();
  for (let i = 0; i < s.length; i++) {
    if (!first.has(s[i])) first.set(s[i], i);
    last.set(s[i], i);
  }
  let best = -1;
  for (const start of first.values()) {
    let end = start;
    for (let j = start; j < s.length && first.get(s[j]) >= start; j++) {
      end = Math.max(end, last.get(s[j]));
      if (j === end && j - start + 1 < s.length) best = Math.max(best, j - start + 1);
    }
  }
  return best;
}

module.exports = { maxSubstringLength };
