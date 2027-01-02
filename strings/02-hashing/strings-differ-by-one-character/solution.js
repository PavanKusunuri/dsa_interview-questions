function differByOne(words) {
  const seen = new Set();
  for (const word of words) {
    for (let i = 0; i < word.length; i++) {
      const key = `${i}:${word.slice(0, i)}${word.slice(i + 1)}`;
      if (seen.has(key)) return true;
      seen.add(key);
    }
  }
  return false;
}

module.exports = { differByOne };
