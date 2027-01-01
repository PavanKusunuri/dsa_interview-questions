function twoEditWords(queries, dictionary) {
  return queries.filter((q) => dictionary.some((w) => [...q].filter((c, i) => c !== w[i]).length <= 2));
}

module.exports = { twoEditWords };
