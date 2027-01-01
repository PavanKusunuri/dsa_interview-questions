function reverseMatchingWords(s) {
  const vowels = (w) => (w.match(/[aeiou]/g) ?? []).length;
  const words = s.split(' ');
  const target = vowels(words[0]);
  return words.map((w, i) => (i && vowels(w) === target ? [...w].reverse().join('') : w)).join(' ');
}

module.exports = { reverseMatchingWords };
