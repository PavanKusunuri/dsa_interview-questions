function countDivisibleSubstrings(word) {
  const value = {};
  ['ab', 'cde', 'fgh', 'ijk', 'lmn', 'opq', 'rst', 'uvw', 'xyz'].forEach((group, i) => {
    for (const c of group) value[c] = i + 1;
  });
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    let running = 0;
    for (let j = i; j < word.length; j++) {
      running += value[word[j]];
      if (running % (j - i + 1) === 0) total++;
    }
  }
  return total;
}

module.exports = { countDivisibleSubstrings };
