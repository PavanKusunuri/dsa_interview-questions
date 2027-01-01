function validSubstringCount(word1, word2) {
  const need = new Array(26).fill(0);
  const code = (c) => c.charCodeAt(0) - 97;
  for (const c of word2) need[code(c)]++;
  let missing = word2.length;
  let left = 0;
  let total = 0;
  for (const c of word1) {
    if (need[code(c)]-- > 0) missing--;
    while (!missing) {
      if (++need[code(word1[left++])] > 0) missing++;
    }
    total += left;
  }
  return total;
}

module.exports = { validSubstringCount };
