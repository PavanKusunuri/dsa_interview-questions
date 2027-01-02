function maxIntersectionCount(y) {
  const events = new Map();
  const add = (x, step) => events.set(x, (events.get(x) ?? 0) + step);
  for (let i = 0; i + 1 < y.length; i++) {
    const [a, b] = [y[i], y[i + 1]];
    const start = 2 * a;
    const end = i === y.length - 2 ? 2 * b : 2 * b + (b > a ? -1 : 1);
    add(Math.min(start, end), 1);
    add(Math.max(start, end) + 1, -1);
  }
  let best = 0;
  let current = 0;
  for (const height of [...events.keys()].sort((p, q) => p - q)) {
    current += events.get(height);
    best = Math.max(best, current);
  }
  return best;
}

module.exports = { maxIntersectionCount };
