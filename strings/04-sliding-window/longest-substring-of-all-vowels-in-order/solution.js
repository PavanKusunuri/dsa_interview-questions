function longestBeautifulSubstring(word) {
  let best = 0;
  let start = 0;
  let kinds = 1;
  for (let i = 1; i < word.length; i++) {
    if (word[i] < word[i - 1]) {
      start = i;
      kinds = 1;
    } else if (word[i] > word[i - 1]) kinds++;
    if (kinds === 5) best = Math.max(best, i - start + 1);
  }
  return best;
}

module.exports = { longestBeautifulSubstring };
