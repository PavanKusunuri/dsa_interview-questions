function vowelStrings(words, left, right) {
  return words
    .slice(left, right + 1)
    .filter((w) => 'aeiou'.includes(w[0]) && 'aeiou'.includes(w[w.length - 1])).length;
}

module.exports = { vowelStrings };
