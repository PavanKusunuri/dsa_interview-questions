function secondMostRepeated(words) {
  const count = new Map();
  for (const w of words) count.set(w, (count.get(w) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1])[1][0];
}

module.exports = { secondMostRepeated };
