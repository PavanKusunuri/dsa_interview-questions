function peopleIndexes(favoriteCompanies) {
  const sets = favoriteCompanies.map((x) => new Set(x));
  return favoriteCompanies
    .map((list, i) => [list, i])
    .filter(([list, i]) => !sets.some((b, j) => i !== j && list.every((c) => b.has(c))))
    .map(([, i]) => i);
}

module.exports = { peopleIndexes };
