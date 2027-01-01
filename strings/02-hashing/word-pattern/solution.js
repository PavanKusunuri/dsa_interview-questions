function wordPattern(pattern, s) {
  const words = s.split(' ');
  if (pattern.length !== words.length) return false;
  const pairs = new Set(words.map((w, i) => `${pattern[i]} ${w}`));
  return new Set(pattern).size === pairs.size && new Set(words).size === pairs.size;
}

module.exports = { wordPattern };
