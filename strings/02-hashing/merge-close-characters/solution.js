function mergeCloseCharacters(s, k) {
  const result = [];
  for (const c of s) if (!result.slice(-k).includes(c)) result.push(c);
  return result.join('');
}

module.exports = { mergeCloseCharacters };
