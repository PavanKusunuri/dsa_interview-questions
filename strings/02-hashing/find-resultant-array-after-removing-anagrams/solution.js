function removeAnagrams(words) {
  const key = (w) => [...w].sort().join('');
  return words.filter((w, i) => i === 0 || key(w) !== key(words[i - 1]));
}

module.exports = { removeAnagrams };
