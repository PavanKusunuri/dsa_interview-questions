function countIntersectingIntervals(intervals) {
  let count = 0;
  intervals.forEach(([a, b], i) => {
    for (const [c, d] of intervals.slice(i + 1)) if (a <= d && c <= b) count++;
  });
  return count;
}

module.exports = { countIntersectingIntervals };
