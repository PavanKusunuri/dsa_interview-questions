function shortestWordDistance(words, word1, word2) {
  let best = words.length;
  let previous = -1;
  words.forEach((word, i) => {
    if (word !== word1 && word !== word2) return;
    if (previous >= 0 && (word !== words[previous] || word1 === word2)) {
      best = Math.min(best, i - previous);
    }
    previous = i;
  });
  return best;
}

module.exports = { shortestWordDistance };
