function kthCharacter(s, k) {
  for (const word of s.split(' ')) {
    const size = (word.length * (word.length + 1)) / 2;
    if (k < size) {
      for (let j = 1; ; j++) {
        if (k < j) return word[j - 1];
        k -= j;
      }
    }
    if (k === size) return ' ';
    k -= size + 1;
  }
  return '';
}

module.exports = { kthCharacter };
