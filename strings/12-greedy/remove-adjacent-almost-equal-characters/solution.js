function removeAlmostEqualCharacters(word) {
  let changes = 0;
  for (let i = 1; i < word.length; i++) {
    if (Math.abs(word.charCodeAt(i) - word.charCodeAt(i - 1)) <= 1) {
      changes++;
      i++;
    }
  }
  return changes;
}

module.exports = { removeAlmostEqualCharacters };
