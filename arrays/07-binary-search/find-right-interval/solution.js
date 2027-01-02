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
function findRightInterval(intervals) {
  const order = intervals.map((_, i) => i).sort((a, b) => intervals[a][0] - intervals[b][0]);
  const starts = order.map((i) => intervals[i][0]);
  return intervals.map(([, end]) => order[lowerBound(starts, end)] ?? -1);
}

module.exports = { findRightInterval };
