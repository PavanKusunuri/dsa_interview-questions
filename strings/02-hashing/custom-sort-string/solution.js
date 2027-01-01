function customSortString(order, s) {
  const rank = new Map([...order].map((c, i) => [c, i]));
  return [...s].sort((a, b) => (rank.get(a) ?? 27) - (rank.get(b) ?? 27)).join('');
}

module.exports = { customSortString };
