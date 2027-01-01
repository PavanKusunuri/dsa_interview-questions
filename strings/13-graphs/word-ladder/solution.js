function ladderLength(beginWord, endWord, wordList) {
  const unused = new Set(wordList);
  if (!unused.has(endWord)) return 0;
  let level = [beginWord];
  for (let steps = 1; level.length; steps++) {
    const following = [];
    for (const word of level) {
      if (word === endWord) return steps;
      for (let i = 0; i < word.length; i++) {
        for (const c of 'abcdefghijklmnopqrstuvwxyz') {
          const candidate = word.slice(0, i) + c + word.slice(i + 1);
          if (unused.delete(candidate)) following.push(candidate);
        }
      }
    }
    level = following;
  }
  return 0;
}

module.exports = { ladderLength };
