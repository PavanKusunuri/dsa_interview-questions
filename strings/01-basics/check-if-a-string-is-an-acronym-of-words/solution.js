function isAcronym(words, s) {
  return words.map((w) => w[0]).join('') === s;
}

module.exports = { isAcronym };
