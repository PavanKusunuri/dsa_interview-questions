function minimumDistance(points) {
  const u = points.map(([x, y]) => x + y);
  const v = points.map(([x, y]) => x - y);
  const candidates = new Set();
  for (const values of [u, v]) {
    let low = 0;
    let high = 0;
    values.forEach((x, i) => {
      if (x < values[low]) low = i;
      if (x > values[high]) high = i;
    });
    candidates.add(low).add(high);
  }
  const spread = (values, skip) => {
    let low = Infinity;
    let high = -Infinity;
    values.forEach((x, i) => {
      if (i === skip) return;
      low = Math.min(low, x);
      high = Math.max(high, x);
    });
    return high - low;
  };
  return Math.min(...[...candidates].map((i) => Math.max(spread(u, i), spread(v, i))));
}

module.exports = { minimumDistance };
