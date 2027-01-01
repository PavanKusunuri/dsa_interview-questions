function closeStrings(word1, word2) {
  const profile = (word) => {
    const count = {};
    for (const c of word) count[c] = (count[c] ?? 0) + 1;
    const letters = Object.keys(count).sort().join('');
    return letters + '|' + Object.values(count).sort((a, b) => a - b).join(',');
  };
  return profile(word1) === profile(word2);
}

module.exports = { closeStrings };
