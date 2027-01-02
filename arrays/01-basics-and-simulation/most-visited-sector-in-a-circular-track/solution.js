function mostVisited(n, rounds) {
  const start = rounds[0];
  const end = rounds[rounds.length - 1];
  const sectors = Array.from({ length: n }, (_, i) => i + 1);
  return sectors.filter((s) => (start <= end ? s >= start && s <= end : s <= end || s >= start));
}

module.exports = { mostVisited };
