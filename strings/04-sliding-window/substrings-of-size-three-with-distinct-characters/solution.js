function countGoodSubstrings(s) {
  let count = 0;
  for (let i = 0; i + 3 <= s.length; i++) {
    if (new Set(s.slice(i, i + 3)).size === 3) count++;
  }
  return count;
}

module.exports = { countGoodSubstrings };
