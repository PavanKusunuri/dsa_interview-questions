function countPoints(points, queries) {
  return queries.map(([x, y, r]) => points.filter(([a, b]) => (a - x) ** 2 + (b - y) ** 2 <= r * r).length);
}

module.exports = { countPoints };
