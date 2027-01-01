function findValidPair(s) {
  const count = new Array(10).fill(0);
  for (const c of s) count[Number(c)]++;
  for (let i = 0; i + 1 < s.length; i++) {
    const a = Number(s[i]);
    const b = Number(s[i + 1]);
    if (a !== b && count[a] === a && count[b] === b) return s.slice(i, i + 2);
  }
  return '';
}

module.exports = { findValidPair };
