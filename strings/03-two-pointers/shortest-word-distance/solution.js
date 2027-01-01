function shortestDistance(words, word1, word2) {
  let best = words.length;
  let i1 = -1;
  let i2 = -1;
  words.forEach((word, i) => {
    if (word === word1) i1 = i;
    else if (word === word2) i2 = i;
    if (i1 >= 0 && i2 >= 0) best = Math.min(best, Math.abs(i1 - i2));
  });
  return best;
}

module.exports = { shortestDistance };
