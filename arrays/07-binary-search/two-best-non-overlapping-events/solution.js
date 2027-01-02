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
function maxTwoEvents(events) {
  const s = [...events].sort((a, b) => a[0] - b[0]);
  const starts = s.map((e) => e[0]);
  const suffix = new Array(s.length + 1).fill(0);
  for (let i = s.length - 1; i >= 0; i--) suffix[i] = Math.max(suffix[i + 1], s[i][2]);
  return s.reduce((best, [, end, value]) => Math.max(best, value + suffix[upperBound(starts, end)]), 0);
}

module.exports = { maxTwoEvents };
