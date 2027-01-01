function trimTrailingVowels(s) {
  return s.replace(/[aeiou]+$/, '');
}

module.exports = { trimTrailingVowels };
