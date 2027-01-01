function maxDisjointSubstrings(word) {
  let first = new Map();
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const c = word[i];
    if (!first.has(c)) first.set(c, i);
    else if (i - first.get(c) >= 3) {
      count++;
      first = new Map();
    }
  }
  return count;
}

module.exports = { maxDisjointSubstrings };
