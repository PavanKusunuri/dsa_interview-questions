function isAlienSorted(words, order) {
  const rank = new Map([...order].map((c, i) => [c, i]));
  const inOrder = (a, b) => {
    for (let i = 0; i < a.length; i++) {
      if (i === b.length) return false;
      if (a[i] !== b[i]) return rank.get(a[i]) < rank.get(b[i]);
    }
    return true;
  };
  return words.every((w, i) => i === 0 || inOrder(words[i - 1], w));
}

module.exports = { isAlienSorted };
