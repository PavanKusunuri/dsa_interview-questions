function countOddLetters(n) {
  const words = 'zero one two three four five six seven eight nine'.split(' ');
  const odd = new Set();
  for (const digit of String(n)) {
    for (const c of words[Number(digit)]) {
      if (!odd.delete(c)) odd.add(c);
    }
  }
  return odd.size;
}

module.exports = { countOddLetters };
