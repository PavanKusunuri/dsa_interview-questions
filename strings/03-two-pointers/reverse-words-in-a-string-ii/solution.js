function reverseWordsInPlace(s) {
  const flip = (i, j) => {
    for (; i < j; i++, j--) [s[i], s[j]] = [s[j], s[i]];
  };
  flip(0, s.length - 1);
  for (let i = 0, start = 0; i <= s.length; i++) {
    if (i === s.length || s[i] === ' ') {
      flip(start, i - 1);
      start = i + 1;
    }
  }
}

module.exports = { reverseWordsInPlace };
