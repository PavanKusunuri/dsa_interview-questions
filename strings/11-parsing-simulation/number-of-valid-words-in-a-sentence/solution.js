function countValidWords(sentence) {
  const pattern = /^([a-z]+(-[a-z]+)?)?[!.,]?$/;
  return sentence.split(' ').filter((t) => t && pattern.test(t)).length;
}

module.exports = { countValidWords };
