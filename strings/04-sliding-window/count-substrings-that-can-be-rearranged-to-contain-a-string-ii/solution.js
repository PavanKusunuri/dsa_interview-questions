function validSubstringCountLarge(word1, word2) {
  const need = new Int32Array(26);
  for (let i = 0; i < word2.length; i++) need[word2.charCodeAt(i) - 97]++;
  let missing = word2.length;
  let left = 0;
  let total = 0;
  for (let right = 0; right < word1.length; right++) {
    if (need[word1.charCodeAt(right) - 97]-- > 0) missing--;
    while (!missing) {
      if (++need[word1.charCodeAt(left++) - 97] > 0) missing++;
    }
    total += left;
  }
  return total;
}

module.exports = { validSubstringCountLarge };
