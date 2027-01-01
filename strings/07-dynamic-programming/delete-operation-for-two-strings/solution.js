function minDeleteSteps(word1, word2) {
  const row = new Array(word2.length + 1).fill(0);
  for (const a of word1) {
    let diagonal = 0;
    for (let j = 1; j <= word2.length; j++) {
      const above = row[j];
      row[j] = a === word2[j - 1] ? diagonal + 1 : Math.max(above, row[j - 1]);
      diagonal = above;
    }
  }
  return word1.length + word2.length - 2 * row[word2.length];
}

module.exports = { minDeleteSteps };
