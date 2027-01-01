function isValidWord(word) {
  return word.length >= 3 && /^[a-z0-9]+$/i.test(word) && /[aeiou]/i.test(word) && /(?![aeiou])[a-z]/i.test(word);
}

module.exports = { isValidWord };
