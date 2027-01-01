function shortestSubstrings(arr) {
  return arr.map((word, i) => {
    for (let size = 1; size <= word.length; size++) {
      const parts = [];
      for (let s = 0; s + size <= word.length; s++) parts.push(word.slice(s, s + size));
      const found = parts.sort().find((p) => arr.every((other, j) => j === i || !other.includes(p)));
      if (found) return found;
    }
    return '';
  });
}

module.exports = { shortestSubstrings };
