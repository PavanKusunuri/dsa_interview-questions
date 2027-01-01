function checkIfPangram(sentence) {
  return new Set(sentence).size === 26;
}

module.exports = { checkIfPangram };
