function queryResults(limit, queries) {
  const ball = new Map();
  const count = new Map();
  return queries.map(([x, color]) => {
    if (ball.has(x)) {
      const old = ball.get(x);
      count.set(old, count.get(old) - 1);
      if (!count.get(old)) count.delete(old);
    }
    ball.set(x, color);
    count.set(color, (count.get(color) ?? 0) + 1);
    return count.size;
  });
}

module.exports = { queryResults };
