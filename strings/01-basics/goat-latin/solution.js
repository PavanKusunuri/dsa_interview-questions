function toGoatLatin(sentence) {
  return sentence
    .split(' ')
    .map((word, i) => {
      if (!/^[aeiou]/i.test(word)) word = word.slice(1) + word[0];
      return word + 'ma' + 'a'.repeat(i + 1);
    })
    .join(' ');
}

module.exports = { toGoatLatin };
