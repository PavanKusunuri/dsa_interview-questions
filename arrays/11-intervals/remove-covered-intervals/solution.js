function removeCoveredIntervals(intervals) {
  let count = 0;
  let farthest = 0;
  for (const [, end] of [...intervals].sort((a, b) => a[0] - b[0] || b[1] - a[1])) {
    if (end > farthest) {
      count++;
      farthest = end;
    }
  }
  return count;
}

module.exports = { removeCoveredIntervals };
