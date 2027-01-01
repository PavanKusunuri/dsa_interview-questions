function replaceWords(dictionary, sentence) {
  const roots = new Set(dictionary);
  return sentence
    .split(' ')
    .map((word) => {
      for (let i = 1; i < word.length; i++) {
        if (roots.has(word.slice(0, i))) return word.slice(0, i);
      }
      return word;
    })
    .join(' ');
}

module.exports = { replaceWords };
