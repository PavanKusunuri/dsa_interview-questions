function firstRepeatedWord(sentence) {
  const seen = new Set();
  for (const word of sentence.split(' ').filter(Boolean)) {
    if (seen.has(word)) return word;
    seen.add(word);
  }
  return '';
}

module.exports = { firstRepeatedWord };
