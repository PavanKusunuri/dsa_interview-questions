// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function minimumRelativeLosses(prices, queries) {
  const a = [...prices].sort((x, y) => x - y);
  const n = a.length;
  const prefix = [0];
  for (const p of a) prefix.push(prefix[prefix.length - 1] + p);
  return queries.map(([k, m]) => {
    const cheap = upperBound(a, k);
    let low = Math.max(0, m - (n - cheap));
    let high = Math.min(m, cheap);
    while (low < high) {
      const mid = (low + high) >> 1;
      // is taking one more cheap chocolate (instead of a dear one) still worth it?
      if (a[mid] + a[n - m + mid] < 2 * k) low = mid + 1;
      else high = mid;
    }
    const dear = m - low;
    return prefix[low] + 2 * k * dear - (prefix[n] - prefix[n - dear]);
  });
}

module.exports = { minimumRelativeLosses };
