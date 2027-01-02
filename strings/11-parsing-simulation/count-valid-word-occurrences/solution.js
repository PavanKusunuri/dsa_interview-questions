function countWordOccurrences(chunks, queries) {
  const count = new Map();
  for (const word of chunks.join('').match(/[a-z]+(?:-[a-z]+)*/g) ?? []) {
    count.set(word, (count.get(word) ?? 0) + 1);
  }
  return queries.map((q) => count.get(q) ?? 0);
}

module.exports = { countWordOccurrences };
