function groupStrings(strings) {
  const groups = new Map();
  for (const word of strings) {
    const gaps = [];
    for (let i = 1; i < word.length; i++) {
      gaps.push((word.charCodeAt(i) - word.charCodeAt(i - 1) + 26) % 26);
    }
    const key = `${word.length}:${gaps.join(',')}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

module.exports = { groupStrings };
