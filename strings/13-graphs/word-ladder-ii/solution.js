function findLadders(beginWord, endWord, wordList) {
  const unused = new Set(wordList);
  unused.delete(beginWord);
  const parents = new Map();
  let level = new Set([beginWord]);
  while (level.size && !level.has(endWord)) {
    const following = new Set();
    for (const word of level) {
      for (let i = 0; i < word.length; i++) {
        for (const c of 'abcdefghijklmnopqrstuvwxyz') {
          const candidate = word.slice(0, i) + c + word.slice(i + 1);
          if (!unused.has(candidate)) continue;
          following.add(candidate);
          if (!parents.has(candidate)) parents.set(candidate, []);
          parents.get(candidate).push(word);
        }
      }
    }
    for (const word of following) unused.delete(word);
    level = following;
  }
  const build = (word) => {
    if (word === beginWord) return [[beginWord]];
    return (parents.get(word) ?? []).flatMap((p) => build(p).map((path) => [...path, word]));
  };
  return level.has(endWord) ? build(endWord) : [];
}

module.exports = { findLadders };
