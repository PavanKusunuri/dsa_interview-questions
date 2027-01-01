function validWordSquare(words) {
  return words.every((word, r) => [...word].every((ch, c) => words[c]?.[r] === ch));
}

module.exports = { validWordSquare };
