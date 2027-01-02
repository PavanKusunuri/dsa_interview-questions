function assignBikes(workers, bikes) {
  const buckets = [];
  workers.forEach(([x, y], w) =>
    bikes.forEach(([p, q], b) => {
      const distance = Math.abs(x - p) + Math.abs(y - q);
      (buckets[distance] ??= []).push([w, b]);
    }),
  );
  const result = new Array(workers.length).fill(-1);
  const taken = new Set();
  for (const pairs of Object.values(buckets)) {
    for (const [w, b] of pairs) {
      if (result[w] >= 0 || taken.has(b)) continue;
      result[w] = b;
      taken.add(b);
    }
  }
  return result;
}

module.exports = { assignBikes };
