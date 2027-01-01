function answerString(word, numFriends) {
  if (numFriends === 1) return word;
  const size = word.length - numFriends + 1;
  let best = '';
  for (let i = 0; i < word.length; i++) {
    const part = word.slice(i, i + size);
    if (part > best) best = part;
  }
  return best;
}

module.exports = { answerString };
