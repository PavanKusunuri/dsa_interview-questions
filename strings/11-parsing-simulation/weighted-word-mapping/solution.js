function mapWordWeights(words, weights) {
  return words
    .map((w) => {
      const total = [...w].reduce((a, c) => a + weights[c.charCodeAt(0) - 97], 0);
      return String.fromCharCode(122 - (total % 26));
    })
    .join('');
}

module.exports = { mapWordWeights };
