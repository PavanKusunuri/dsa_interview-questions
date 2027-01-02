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
function maxPathLength(coordinates, k) {
  const [px, py] = coordinates[k];
  const longest = (points) => {
    const tails = [];
    for (const [, y] of points.sort((a, b) => a[0] - b[0] || b[1] - a[1])) tails[lowerBound(tails, y)] = y;
    return tails.length;
  };
  const before = coordinates.filter(([x, y]) => x < px && y < py);
  const after = coordinates.filter(([x, y]) => x > px && y > py);
  return longest(before) + 1 + longest(after);
}

module.exports = { maxPathLength };
