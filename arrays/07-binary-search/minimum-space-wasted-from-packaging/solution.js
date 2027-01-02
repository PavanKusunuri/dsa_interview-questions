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
function minWastedSpace(packages, boxes) {
  const s = [...packages].sort((a, b) => a - b);
  let best = Infinity;
  for (const supplier of boxes) {
    const sizes = [...supplier].sort((a, b) => a - b);
    if (sizes[sizes.length - 1] < s[s.length - 1]) continue;
    let used = 0;
    let start = 0;
    for (const size of sizes) {
      const end = upperBound(s, size);
      used += size * (end - start);
      start = end;
    }
    best = Math.min(best, used);
  }
  return best === Infinity ? -1 : (best - s.reduce((a, b) => a + b, 0)) % 1000000007;
}

module.exports = { minWastedSpace };
