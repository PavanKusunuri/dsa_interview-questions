// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function shortestDistanceColor(colors, queries) {
  const where = new Map();
  colors.forEach((colour, i) => {
    if (!where.has(colour)) where.set(colour, []);
    where.get(colour).push(i);
  });
  return queries.map(([index, colour]) => {
    const positions = where.get(colour);
    if (!positions) return -1;
    const j = lowerBound(positions, index);
    return Math.min(...positions.slice(Math.max(j - 1, 0), j + 1).map((p) => Math.abs(p - index)));
  });
}

module.exports = { shortestDistanceColor };
