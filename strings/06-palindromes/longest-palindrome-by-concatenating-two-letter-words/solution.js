function longestPalindromeWords(words) {
  const waiting = new Map();
  let length = 0;
  for (const word of words) {
    const mirror = word[1] + word[0];
    if (waiting.get(mirror)) {
      waiting.set(mirror, waiting.get(mirror) - 1);
      length += 4;
    } else waiting.set(word, (waiting.get(word) ?? 0) + 1);
  }
  const middle = [...waiting].some(([w, n]) => n && w[0] === w[1]);
  return length + (middle ? 2 : 0);
}

module.exports = { longestPalindromeWords };
