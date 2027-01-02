function eraseOverlapIntervals(intervals) {
  let end = -Infinity;
  let removed = 0;
  for (const [a, b] of [...intervals].sort((x, y) => x[1] - y[1])) {
    if (a >= end) end = b;
    else removed++;
  }
  return removed;
}

module.exports = { eraseOverlapIntervals };
