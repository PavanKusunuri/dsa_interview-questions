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
function minConnectedGroups(intervals, k) {
  const merged = [];
  for (const [start, end] of [...intervals].sort((a, b) => a[0] - b[0])) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  const starts = merged.map((m) => m[0]);
  const saved = merged.reduce((best, [, end], i) => Math.max(best, upperBound(starts, end + k) - 1 - i), 0);
  return merged.length - saved;
}

module.exports = { minConnectedGroups };
