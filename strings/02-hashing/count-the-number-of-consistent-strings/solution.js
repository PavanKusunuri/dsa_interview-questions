function countConsistentStrings(allowed, words) {
  const ok = new Set(allowed);
  return words.filter((w) => [...w].every((c) => ok.has(c))).length;
}

module.exports = { countConsistentStrings };
