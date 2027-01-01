function isSumEqual(firstWord, secondWord, targetWord) {
  const value = (w) => Number([...w].map((c) => c.charCodeAt(0) - 97).join(''));
  return value(firstWord) + value(secondWord) === value(targetWord);
}

module.exports = { isSumEqual };
