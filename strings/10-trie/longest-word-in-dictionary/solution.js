function longestWordBuildable(words) {
  const built = new Set(['']);
  let best = '';
  for (const word of [...words].sort()) {
    if (!built.has(word.slice(0, -1))) continue;
    built.add(word);
    if (word.length > best.length) best = word;
  }
  return best;
}

module.exports = { longestWordBuildable };
