function wordsAbbreviation(words) {
  const short = (word, size) => {
    const skipped = word.length - size - 1;
    return skipped > 1 ? `${word.slice(0, size)}${skipped}${word[word.length - 1]}` : word;
  };
  const size = words.map(() => 1);
  const result = words.map((w) => short(w, 1));
  for (;;) {
    const groups = new Map();
    result.forEach((a, i) => {
      if (!groups.has(a)) groups.set(a, []);
      groups.get(a).push(i);
    });
    const clashes = [...groups.values()].filter((g) => g.length > 1);
    if (!clashes.length) return result;
    for (const group of clashes) {
      for (const i of group) result[i] = short(words[i], ++size[i]);
    }
  }
}

module.exports = { wordsAbbreviation };
