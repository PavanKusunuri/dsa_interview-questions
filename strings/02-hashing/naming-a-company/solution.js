function distinctNames(ideas) {
  const groups = new Map();
  for (const word of ideas) {
    if (!groups.has(word[0])) groups.set(word[0], new Set());
    groups.get(word[0]).add(word.slice(1));
  }
  const sets = [...groups.values()];
  let total = 0;
  for (let i = 0; i < sets.length; i++) {
    for (let j = i + 1; j < sets.length; j++) {
      let shared = 0;
      for (const suffix of sets[i]) if (sets[j].has(suffix)) shared++;
      total += 2 * (sets[i].size - shared) * (sets[j].size - shared);
    }
  }
  return total;
}

module.exports = { distinctNames };
