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
function countIntersectingIntervals(intervals) {
  const ends = intervals.map((i) => i[1]).sort((a, b) => a - b);
  const n = intervals.length;
  return intervals.reduce((total, [s]) => total - lowerBound(ends, s), (n * (n - 1)) / 2);
}

module.exports = { countIntersectingIntervals };
