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
function maxDistance(side, points, k) {
  const along = ([x, y]) => {
    if (x === 0) return y;
    if (y === side) return side + x;
    if (x === side) return 3 * side - y;
    return 4 * side - x;
  };
  const p = points.map(along).sort((a, b) => a - b);
  const n = p.length;
  const fits = (d) => {
    for (let start = 0; start < n; start++) {
      let at = start;
      let chosen = 1;
      while (chosen < k) {
        at = lowerBound(p, p[at] + d);
        if (at === n) break;
        chosen++;
      }
      if (chosen === k && p[start] + 4 * side - p[at] >= d) return true;
      if (p[start] >= p[0] + d) break;
    }
    return false;
  };
  let low = 1;
  let high = side;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maxDistance };
