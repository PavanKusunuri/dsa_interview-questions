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
function maxDepthBst(order) {
  const keys = [];
  const depth = new Map();
  let best = 0;
  for (const x of order) {
    const i = lowerBound(keys, x);
    const value = 1 + Math.max(i ? depth.get(keys[i - 1]) : 0, i < keys.length ? depth.get(keys[i]) : 0);
    depth.set(x, value);
    best = Math.max(best, value);
    keys.splice(i, 0, x);
  }
  return best;
}

module.exports = { maxDepthBst };
