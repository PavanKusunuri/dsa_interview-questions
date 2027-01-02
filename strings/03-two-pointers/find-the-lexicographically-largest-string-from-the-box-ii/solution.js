function answerStringLarge(word, numFriends) {
  if (numFriends === 1) return word;
  const n = word.length;
  let i = 0;
  let j = 1;
  let k = 0;
  while (j + k < n) {
    const a = word[i + k];
    const b = word[j + k];
    if (a === b) k++;
    else if (a < b) {
      i = Math.max(j, i + k + 1);
      j = i + 1;
      k = 0;
    } else {
      j += k + 1;
      k = 0;
    }
  }
  return word.slice(i, i + n - numFriends + 1);
}

module.exports = { answerStringLarge };
