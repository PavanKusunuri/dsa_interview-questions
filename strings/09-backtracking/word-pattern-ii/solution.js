function wordPatternMatch(pattern, s) {
  const mapping = new Map();
  const used = new Set();
  const backtrack = (p, i) => {
    if (p === pattern.length) return i === s.length;
    const letter = pattern[p];
    if (mapping.has(letter)) {
      const word = mapping.get(letter);
      return s.startsWith(word, i) && backtrack(p + 1, i + word.length);
    }
    for (let end = i + 1; end <= s.length; end++) {
      const word = s.slice(i, end);
      if (used.has(word)) continue;
      mapping.set(letter, word);
      used.add(word);
      if (backtrack(p + 1, end)) return true;
      mapping.delete(letter);
      used.delete(word);
    }
    return false;
  };
  return backtrack(0, 0);
}

module.exports = { wordPatternMatch };
