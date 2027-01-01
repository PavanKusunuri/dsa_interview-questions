function reversePrefix(word, ch) {
  const end = word.indexOf(ch) + 1;
  return [...word.slice(0, end)].reverse().join('') + word.slice(end);
}

module.exports = { reversePrefix };
