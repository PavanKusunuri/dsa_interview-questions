function countVowelSubstrings(word) {
  const last = { a: -1, e: -1, i: -1, o: -1, u: -1 };
  let barrier = -1;
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i] in last) {
      last[word[i]] = i;
      total += Math.max(0, Math.min(...Object.values(last)) - barrier);
    } else barrier = i;
  }
  return total;
}

module.exports = { countVowelSubstrings };
