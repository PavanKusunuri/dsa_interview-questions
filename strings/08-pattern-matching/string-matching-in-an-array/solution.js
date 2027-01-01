function stringMatching(words) {
  return words.filter((a) => words.some((b) => a !== b && b.includes(a)));
}

module.exports = { stringMatching };
